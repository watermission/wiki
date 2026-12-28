import test from 'node:test'
import assert from 'node:assert/strict'
import { Readable } from 'node:stream'
import { generateKeyPair, SignJWT } from 'jose'
import { readFile } from 'node:fs/promises'
import { tryTools } from '../scripts/try-mcp.mjs'
import { mcp } from '../scripts/mcp.mjs'

const site = 'http://localhost:8080'
const base = 'https://example.neon.tech/test/auth'
const {privateKey,publicKey} = await generateKeyPair('EdDSA')
const sign = (claims={})=>new SignJWT({
  sub:'employee',iss:base,aud:[site+'/mcp',base+'/oauth2/userinfo'],
  scope:'openid email',client_id:'demo',exp:Math.floor(Date.now()/1000)+60,...claims
}).setProtectedHeader({alg:'EdDSA'}).sign(privateKey)
const valid = await sign()
async function visit({path='/mcp',method='tools/list',params={},token=valid,identity={},verb='POST',id=1}={}) {
  const handle = mcp({site,base},publicKey,async url=>{
    assert.equal(url,base+'/oauth2/userinfo')
    return Response.json({sub:'employee',email_verified:true,email:'example@watermission.org',...identity})
  })
  const req = Readable.from([Buffer.from(JSON.stringify({jsonrpc:'2.0',id,method,params}))])
  req.url = path
  req.method = verb
  req.headers = {cookie:'wiki_session=demo','content-type':'application/json',authorization:token?'Bearer '+token:''}
  const headers = {}
  const res = {setHeader(k,v){headers[k]=v},end(text){this.body = text && JSON.parse(text)}}
  await handle(req,res,()=>assert.fail('unhandled request'))
  return {status:res.statusCode,headers,...res.body}
}

test('MCP discovery and access checks',async()=>{
  const challenge = await visit({token:null})
  assert.equal(challenge.status,401)
  assert.match(challenge.headers['WWW-Authenticate'],/oauth-protected-resource\/mcp/)
  assert.deepEqual((await visit({path:'/.well-known/oauth-protected-resource/mcp',token:null})).authorization_servers,[base])
  for (const token of ['invalid',await sign({iss:'https://other.example'}),await sign({aud:'wrong'}),await sign({scope:'openid'}),await sign({exp:1})]) {
    assert.equal((await visit({token})).status,401)
  }
  for (const identity of [{sub:'other'},{email_verified:false},{email:'user@example.org'}]) {
    assert.equal((await visit({identity})).status,401)
  }
  assert.equal((await visit({verb:'GET'})).status,405)
})

test('MCP initializes and exposes only read-only search and fetch',async()=>{
  const {result} = await visit({method:'initialize',params:{protocolVersion:'2025-06-18'}})
  assert.equal(result.protocolVersion,'2025-06-18')
  const {tools} = (await visit()).result
  assert.deepEqual(tools.map(t=>t.name),['search','fetch'])
  assert.ok(tools.every(t=>t.annotations.readOnlyHint))
  const call = (name,args)=>visit({method:'tools/call',params:{name,arguments:args}})
  const [article] = JSON.parse(await readFile('_site/wiki.json','utf8'))
  const matches = await call('search',{query:article.title})
  const hit = JSON.parse(matches.result.content[0].text).results.find(item=>item.url===site+article.url)
  const full = await call('fetch',{id:hit.id})
  assert.equal(full.result.structuredContent.text,article.body)
  assert.equal((await call('fetch',{id:'../.env.local'})).result.isError,true)
  assert.equal((await call('write',{})).error.code,-32602)
})

test('local OAuth test client can call the wiki MCP server',async()=>{
  const [article] = JSON.parse(await readFile('_site/wiki.json','utf8'))
  await tryTools(valid, async (url,options)=>{
    assert.equal(url,site+'/mcp')
    assert.equal(options.headers.Authorization,'Bearer '+valid)
    const message = JSON.parse(options.body)
    const {status,headers,...body} = await visit({...message,token:valid})
    return Response.json(body,{status})
  },article.title)
})

test('HTTPS setup accepts only a site origin and preserves localhost development',async()=>{
  const {siteOrigin} = await import('../scripts/check-mcp.mjs')
  assert.equal(siteOrigin(),site)
  assert.equal(siteOrigin('https://wiki.example.org/'),'https://wiki.example.org')
  for (const value of ['http://example.org','https://example.org/mcp','https://user@example.org','https://example.org/?key=value']) {
    assert.throws(()=>siteOrigin(value))
  }
})

test('Cloudflare listener keeps the wiki and mutations private, forwards MCP and discovery',async()=>{
  const {gateway} = await import('../scripts/cloudflare-mcp.mjs')
  const origin = 'https://wiki-test.trycloudflare.com'
  const {neonAuth} = await import('../scripts/neon-auth.mjs')
  const handle = gateway(neonAuth({site:origin,base}))
  async function visit(url,method='GET') {
    const headers = {}
    const res = {
      setHeader(k,v){headers[k]=v},
      writeHead(status){this.statusCode=status; return this},
      end(data){this.body=data}
    }
    const req = {method,url,headers:{cookie:'wiki_session=sample'}}
    await handle(req,res)
    return {status:res.statusCode,headers,body:res.body}
  }
  for (const path of ['/','/wiki.json','/wiki/brand-guidelines/','/llms-full.txt','/login/','/.env.local','/js/../wiki.json']) {
    assert.equal((await visit(path)).status,401)
  }
  assert.equal((await visit('/wiki/brand-guidelines/','PUT')).status,401)
  assert.equal((await visit('/oauth/login/','POST')).status,405)
  const challenge = await visit('/mcp','POST')
  assert.equal(challenge.status,401)
  assert.ok(challenge.headers['WWW-Authenticate'].includes(origin+'/.well-known/oauth-protected-resource/mcp'))
  const meta = await visit('/.well-known/oauth-protected-resource/mcp')
  assert.equal(JSON.parse(meta.body).resource,origin+'/mcp')
  assert.equal(JSON.parse((await visit('/oauth/config')).body).issuer,base)
})

test('Quick Tunnel retries slow DNS with the same hostname and never uses the registration API',async()=>{
  const {tunnelOrigin,waitForTunnel} = await import('../scripts/cloudflare-mcp.mjs')
  const origin = 'https://example-wiki-test.trycloudflare.com'
  assert.equal(tunnelOrigin('Request to https://api.trycloudflare.com/tunnel'),undefined)
  assert.equal(tunnelOrigin('INF | '+origin+' |'),origin)
  assert.equal(tunnelOrigin(origin+'.example.org'),undefined)
  let elapsed = 0
  const messages = []
  const pending = new Promise(()=>{})
  const options = {
    diagnose:async host=>{assert.equal(host,new URL(origin).hostname); return 'DNS comparison'},
    now:()=>elapsed, sleep:async ms=>{elapsed+=ms}, log:msg=>messages.push(msg),
    probe:async url=>{
      assert.equal(url,origin)
      if (elapsed<60000) throw new Error('fetch failed',{cause:{code:'ENOTFOUND'}})
    }
  }
  await waitForTunnel(origin,pending,options)
  assert.equal(elapsed,60000)
  assert.equal(messages.filter(msg=>msg==='DNS comparison').length,1)
  assert.match(messages[0],/example-wiki-test.trycloudflare.com .*ENOTFOUND/)
  elapsed=0
  await assert.rejects(waitForTunnel(origin,pending,{...options,timeout:6000}),/DNS lookup failed.*Neon settings were not changed/)
})

test('Cloudflare DNS comparison reports public answers, missing records and unavailable diagnostics',async()=>{
  const {diagnoseDns} = await import('../scripts/cloudflare-mcp.mjs')
  const host = 'example.trycloudflare.com'
  const lookup = data=>diagnoseDns(host,async url=>{
    assert.equal(new URL(url).searchParams.get('name'),host)
    return Response.json(data)
  })
  assert.match(await lookup({Status:0,Answer:[{type:1}]}),/resolves this host/)
  assert.match(await lookup({Status:3}),/NXDOMAIN/)
  assert.match(await diagnoseDns(host,async()=>{throw Error()}),/unavailable/)
})

test('ngrok accepts only HTTPS free origins from tunnel startup events',async()=>{
  const {ngrokOrigin} = await import('../scripts/cloudflare-mcp.mjs')
  const parse = url=>ngrokOrigin(JSON.stringify({msg:'started tunnel',url}))
  for (const url of ['https://wiki.ngrok-free.dev','https://wiki.ngrok-free.app']) assert.equal(parse(url),url)
  for (const url of ['http://wiki.ngrok-free.dev','https://wiki.ngrok-free.app.example.org','https://wiki.ngrok-free.dev/path']) assert.equal(parse(url),undefined)
  assert.equal(ngrokOrigin('invalid'),undefined)
  assert.equal(ngrokOrigin(JSON.stringify({url:'https://wiki.ngrok-free.dev'})),undefined)
})
