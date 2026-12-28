import assert from 'node:assert/strict'
import test from 'node:test'
import { Readable } from 'node:stream'
import { readFile } from 'node:fs/promises'
import { JSDOM } from 'jsdom'
import { PGlite } from '@electric-sql/pglite'
import { sourceArticles, wikiStore } from '../scripts/wiki-store.mjs'
import { neonAuth } from '../scripts/neon-auth.mjs'
import { callTool } from '../scripts/wiki-tools.mjs'

const site = 'https://wiki.example.org'
const base = 'https://example.neon.tech/db/auth'
const user = {id:'person',email:'person@watermission.org',emailVerified:true}
const [item] = await sourceArticles()
const payload = {revision:0,body:'New intro\n\n## Zebrafish\n\n<script>unsafe()</script>',tags:['Wave','wave'],categories:['Planning']}

async function visit(store,url,{edit,origin=site,login=user}={}) {
  const req = Readable.from(edit?[Buffer.from(JSON.stringify(edit))]:[])
  req.method = edit?'PUT':'GET'
  req.url = url
  req.headers = {origin,'content-type':'application/json',cookie:'__Host-wiki_session=sample'}
  const original = globalThis.fetch
  const res = {setHeader(){},end(value){this.body=value}}
  try {
    globalThis.fetch = async ()=>Response.json(login && {session:{expiresAt:'2099-01-01'},user:login})
    await neonAuth({site,base,store})(req,res,()=>assert.fail('Unexpected passthrough'))
    return res
  } finally { globalThis.fetch = original }
}

test('verified wiki users can save, conflicting and invalid edits are rejected',async t=>{
  const db = new PGlite()
  t.after(()=>db.close())
  const query = async (sql,args)=>(await db.query(sql,args)).rows
  const store = wikiStore(null,query)
  const edit = options=>visit(store,item.url,{edit:payload,...options}).then(r=>r.statusCode)
  assert.equal(await edit({origin:'https://elsewhere.org'}),403)
  assert.equal(await edit({login:null}),401)
  assert.equal(await edit({login:{...user,emailVerified:false}}),403)
  assert.equal(await edit({edit:{...payload,body:''}}),400)
  assert.equal(await edit({edit:{...payload,tags:['bad\nlabel']}}),400)
  assert.equal(await edit(),204)
  assert.equal(await edit(),409)
  const fresh = wikiStore(null,query)
  const page = async path=>(await visit(fresh,path)).body
  const html = await page(item.url)
  assert.match(html,/href="#section-1".*Zebrafish/)
  assert.ok(!html.includes('<script>unsafe()'))
  assert.match(await page('/'),/Planning/)
  assert.match(await page('/llms-full.txt'),/Zebrafish/)
  assert.match(await page('/llms.txt'),/New intro/)
  assert.match(await page(item.raw),/tags: \["Wave"\]/)
  const saved = JSON.parse(await page('/wiki.json')).find(a=>a.url===item.url)
  assert.equal(saved.revision,1)
  assert.equal(saved.title,item.title)
  assert.equal(saved.created,item.created)
  const hits = await callTool({name:'search',arguments:{query:'Zebrafish'}},site,fresh.articles)
  assert.equal(hits.structuredContent.results[0].url,site+item.url)
  assert.equal(await edit({edit:{...payload,revision:1}}),204)
  assert.equal((await db.query('SELECT author_id FROM wiki_revisions')).rows.length,2)
})

test('Tiptap loads, labels can be changed, and a conflict keeps the draft open',async()=>{
  const store = {favorites:async()=>new Set(),articles:async()=>[{...item,body:'A **bold** intro.',categories:['Brand'],tags:['Logo']}]}
  const {body} = await visit(store,item.url)
  const {window} = new JSDOM(body,{url:site+item.url,runScripts:'outside-only',pretendToBeVisual:true})
  try {
    const $ = selector=>window.document.querySelector(selector)
    window.HTMLDialogElement.prototype.showModal = function(){this.open=true}
    Object.assign(window,{TextEncoder,TextDecoder})
    let sent
    window.fetch = async (url,options)=>{
      sent = JSON.parse(options.body)
      return {status:409}
    }
    window.eval(await readFile('_site/js/editor.js','utf8'))
    $('#edit-article').onclick()
    assert.ok($('.tiptap strong'))
    $('[data-key=tags] .chip').click()
    $('#add-categories').value='News'
    $('.tiptap strong').textContent='edited'
    await new Promise(resolve=>setTimeout(resolve,20))
    await $('.editor__form').onsubmit({preventDefault(){}})
    assert.deepEqual(sent.categories,['Brand','News'])
    assert.deepEqual(sent.tags,[])
    assert.match(sent.body,/\*\*edited\*\*/)
    assert.ok($('.editor').open)
    assert.match($('.editor [role=status]').textContent,/Someone else/)
  } finally { window.close() }
})

test('favorites are private, persistent, removable and separate from article revisions',async t=>{
  const db = new PGlite()
  t.after(()=>db.close())
  const query = async (sql,args)=>(await db.query(sql,args)).rows
  const store = wikiStore(null,query)
  const path = '/favorites/'
  const edit = {url:item.url,selected:true,user_id:'other'}
  assert.equal((await visit(store,path,{edit,login:null})).statusCode,401)
  assert.equal((await visit(store,path,{edit,origin:'https://other.org'})).statusCode,403)
  assert.equal((await visit(store,path,{edit:{...edit,url:'/unlisted/'}})).statusCode,400)
  assert.equal((await visit(store,path,{edit})).statusCode,204)
  assert.equal((await visit(store,path,{edit})).statusCode,204)
  const fresh = wikiStore(null,query)
  const article = (await visit(fresh,item.url)).body
  assert.match(article,/data-tooltip="Edit"/)
  assert.match(article,/data-favorite="[^"]+" aria-pressed="true"/)
  assert.match(article,/href="\/favorites\/"/)
  assert.doesNotMatch((await visit(fresh,path,{login:{...user,id:'other'}})).body,/data-favorite-row/)
  const {window} = new JSDOM((await visit(fresh,path)).body,{runScripts:'outside-only'})
  try {
    const {document} = window
    assert.equal(document.querySelectorAll('[data-favorite-row]').length,1)
    window.fetch = async (url,opts)=>{
      const result = await visit(fresh,url,{edit:JSON.parse(opts.body)})
      return {status:result.statusCode}
    }
    window.eval(await readFile('_site/js/blocks/favorites.js','utf8'))
    await document.querySelector('[data-favorite]').onclick()
    assert.equal(document.querySelector('#favorites-empty').hidden,false)
    assert.equal((await fresh.favorites(user.id)).size,0)
    assert.equal((await fresh.articles())[0].revision,0)
  } finally { window.close() }
})
