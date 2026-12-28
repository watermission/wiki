import test from 'node:test'
import assert from 'node:assert/strict'
import { Readable } from 'node:stream'
import { neonAuth } from '../scripts/neon-auth.mjs'

const base = 'https://example.neon.tech/db/auth'
const site = 'https://wiki.example.org'
const token = '__Host-wiki_session=sample'
const dates = {createdAt:'2026-01-01T00:00:00Z',updatedAt:'2026-01-01T00:00:00Z'}
const session = {...dates,expiresAt:'2099-01-01T00:00:00Z'}
const user = {...dates,email:'staff@watermission.org',emailVerified:true}

async function visit(url,{post=false,cookie,origin=site,body,upstream}={}) {
  const req = Readable.from([Buffer.from(body || 'email=staff%40watermission.org&password=test')])
  req.url = url
  req.method = post ? 'POST' : 'GET'
  req.headers = {cookie,origin,'content-type':'application/x-www-form-urlencoded'}
  const headers = {}
  const res = {setHeader(k,v){headers[k]=v}, end(){}, statusCode:0}
  const original = globalThis.fetch
  try {
    globalThis.fetch = upstream || (()=>{throw Error('offline')})
    await neonAuth({base,site})(req,res,()=>{res.statusCode=200})
  } finally {
    globalThis.fetch = original
  }
  return {code:res.statusCode,headers}
}

test('public login, protected pages and exports',async()=>{
  assert.equal((await visit('/login/')).code,200)
  assert.equal((await visit('/wiki/example/')).headers.Location,'/login/?next=%2Fwiki%2Fexample%2F')
  for (const path of ['/wiki.json','/wiki/example.md','/llms-full.txt','/llms.txt','/sitemap.xml','/wiki/example/index.html','/login/../wiki.json']) {
    assert.equal((await visit(path)).code,401)
  }
})

test('origin, credentials, session cookie and redirects',async()=>{
  assert.equal((await visit('/login/',{post:true,origin:'https://other.example'})).code,403)
  const failed = await visit('/login/',{post:true,upstream:()=>new Response(null,{status:401})})
  assert.match(failed.headers.Location,/error=1/)
  assert.equal(failed.headers['Set-Cookie'],undefined)
  const upstream = (url,options)=>{
    if (url === base+'/get-session') return Response.json({session,user})
    assert.equal(url,base+'/sign-in/email')
    assert.equal(JSON.parse(options.body).email,user.email)
    assert.equal(new Headers(options.headers).get('origin'),site)
    return new Response('{}',{headers:{'Set-Cookie':'__Secure-neon-auth.session_token=sample; Secure; HttpOnly'}})
  }
  const ok = await visit('/login/?next=%2Fwiki%2Fexample%2F',{post:true,upstream})
  assert.equal(ok.headers.Location,'/wiki/example/')
  assert.equal(ok.headers['Set-Cookie'],token+'; HttpOnly; Path=/; SameSite=Lax; Secure')
  for (const next of ['//evil.example','/..//evil.example','https://evil.example','/\\evil.example']) {
    assert.equal((await visit('/login/?next='+encodeURIComponent(next),{post:true,upstream})).headers.Location,'/')
  }
})

test('session verification, expiry, access and outages',async()=>{
  const check = data=>visit('/wiki.json',{cookie:token,upstream:(url,options)=>{
    assert.equal(url,base+'/get-session')
    assert.equal(new Headers(options.headers).get('Cookie'),'__Secure-neon-auth.session_token=sample')
    return Response.json(data)
  }})
  assert.equal((await check({session,user})).code,200)
  assert.equal((await check({session:{expiresAt:'2000-01-01'},user})).code,401)
  assert.equal((await check(null)).code,401)
  assert.equal((await check({session,user:{...user,emailVerified:false}})).headers.Location,'/login/?denied=1')
  assert.equal((await check({session,user:{...user,email:'staff@other.org'}})).headers.Location,'/login/?denied=1')
  assert.equal((await visit('/',{cookie:token})).code,503)
})

test('logout clears the cookie and revokes the Neon session',async()=>{
  const response = await visit('/logout',{cookie:token,post:true,upstream:url=>{
    assert.equal(url,base+'/sign-out')
    return Response.json({success:true})
  }})
  assert.equal(response.headers.Location,'/login/')
  assert.match(response.headers['Set-Cookie'],/Max-Age=0/)
})

test('reset codes and passwords go to Neon without granting wiki access', async()=>{
  const request = '/login/request-code'
  const reset = '/login/reset-password'
  const body = 'email=staff%40watermission.org&otp=012345&password=example123&confirm=example123'
  const post = true
  assert.equal((await visit(request,{post,origin:'https://other.example'})).code,403)
  assert.equal((await visit(request,{post,body:'email=test@example.org'})).code,400)
  const sent = await visit(request,{post,body,upstream:(url,options)=>{
    assert.equal(url,base+'/forget-password/email-otp')
    assert.deepEqual(JSON.parse(options.body),{email:user.email})
    return Response.json({success:true})
  }})
  assert.equal(sent.code,204)
  assert.equal((await visit(reset,{post,body:body+'x'})).code,400)
  assert.equal((await visit(reset,{post,body,upstream:()=>new Response(null,{status:400})})).code,400)
  const changed = await visit(reset,{post,body,upstream:(url,options)=>{
    assert.equal(url,base+'/email-otp/reset-password')
    assert.deepEqual(JSON.parse(options.body),{email:user.email,otp:'012345',password:'example123'})
    return Response.json({success:true})
  }})
  assert.equal(changed.code,204)
  assert.match(changed.headers['Set-Cookie'],/Max-Age=0/)
})
