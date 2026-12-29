import { sourceArticles } from './wiki-store.mjs'
import { createRequire } from 'node:module'

// Load the same vendored UMD build as the directory, without executing user content.
const require = createRequire(import.meta.url)
const Fuse = require('../vendor/fuse.cjs')

const definitions = [
  ['search','query','Search the Water Mission Marketing Wiki for relevant articles.'],
  ['fetch','id','Return the full Markdown of one wiki article using its search result ID.'],
  ['site_search','query','Search indexed public pages on watermission.org and brand.watermission.org. Results include their source domain and canonical URL.'],
  ['site_fetch','id','Fetch indexed text for a public watermission.org or brand.watermission.org page using its site search result ID.']
]
export const tools = definitions.map(([name,key,description])=>({
  name, description,
  inputSchema:{type:'object',properties:{[key]:{type:'string',minLength:1,maxLength:512}},required:[key],additionalProperties:false},
  annotations:{readOnlyHint:true,destructiveHint:false,idempotentHint:true,openWorldHint:false}
}))

const siteHosts = new Set(['watermission.org','www.watermission.org','brand.watermission.org'])
let siteCache
let siteCacheAt = 0

function cleanHtml(html) {
  const title = /<title[^>]*>([\s\S]*?)<\/title>/i.exec(html)?.[1]
  const text = html.replace(/<(script|style|noscript|svg)[^>]*>[\s\S]*?<\/\1>/gi,' ')
    .replace(/<(br|\/p|\/h[1-6]|\/li|\/tr|\/section|\/article)[^>]*>/gi,'\n')
    .replace(/<[^>]+>/g,' ').replace(/&nbsp;|&#160;/gi,' ').replace(/&amp;/gi,'&')
    .replace(/&quot;|&#34;/gi,'"').replace(/&#39;|&apos;/gi,"'")
    .replace(/&lt;/gi,'<').replace(/&gt;/gi,'>').replace(/&#(\d+);/g,(_,n)=>String.fromCodePoint(Number(n)))
    .replace(/[\t ]+/g,' ').replace(/ *\n */g,'\n').replace(/\n{3,}/g,'\n\n').trim()
  return {title:title?.replace(/<[^>]+>/g,'').replace(/&amp;/g,'&').trim(),text}
}

async function sitePages() {
  if (siteCache && Date.now()-siteCacheAt < 6*60*60*1000) return siteCache
  const pages = []
  const seen = new Set()
  const queue = ['https://watermission.org/','https://brand.watermission.org/']
  while (queue.length && pages.length < 150) {
    const url = queue.shift()
    let parsed
    try { parsed = new URL(url) } catch { continue }
    if (parsed.protocol!=='https:' || !siteHosts.has(parsed.hostname) || seen.has(parsed.href)) continue
    seen.add(parsed.href)
    try {
      const response = await fetch(parsed,{redirect:'manual',signal:AbortSignal.timeout(5000),headers:{accept:'text/html'}})
      if (!response.ok || !response.headers.get('content-type')?.includes('text/html')) continue
      const html = await response.text()
      const content = cleanHtml(html)
      if (content.text.length > 150) pages.push({id:parsed.hostname+parsed.pathname,title:content.title||parsed.pathname,url:parsed.href,domain:parsed.hostname,text:content.text})
      if (pages.length < 150) {
        for (const match of html.matchAll(/<a\b[^>]*href=["']([^"']+)["'][^>]*>/gi)) {
          try {
            const link = new URL(match[1],parsed)
            if (link.protocol==='https:' && siteHosts.has(link.hostname) && !/\.(pdf|png|jpe?g|gif|svg|zip|docx?|pptx?|xlsx?)($|\?)/i.test(link.pathname)) {
              link.hash=''; link.search=''
              if (!seen.has(link.href)) queue.push(link.href)
            }
          } catch {}
        }
      }
    } catch {}
  }
  if (pages.length) { siteCache=pages; siteCacheAt=Date.now() }
  return siteCache||[]
}

export async function callTool({name,arguments:args}={},origin,read=sourceArticles) {
  const key = definitions.find(row=>row[0]===name)?.[1]
  if (!key || !args || Object.keys(args).length!==1 || typeof args[key] !=='string' ||
      !args[key].trim() || args[key].length>512) return null
  if (name==='site_search' || name==='site_fetch') {
    const pages=await sitePages()
    const summary=p=>({id:p.id,title:p.title,url:p.url,domain:p.domain})
    if (name==='site_search') {
      const fuse=new Fuse(pages,{ignoreLocation:true,threshold:0.36,keys:[{name:'title',weight:4},{name:'domain',weight:2},{name:'text',weight:1}]})
      const data={results:fuse.search(args.query.trim(),{limit:20}).map(hit=>summary(hit.item)),indexed_pages:pages.length}
      return {content:[{type:'text',text:JSON.stringify(data)}],structuredContent:data}
    }
    const page=pages.find(item=>item.id===args.id)
    if (!page) return {isError:true,content:[{type:'text',text:'Unknown site page ID.'}]}
    const data={...summary(page),text:page.text}
    return {content:[{type:'text',text:JSON.stringify(data)}],structuredContent:data}
  }
  const articles = await read()
  const summary = a=>({id:a.url.split('/')[2],title:a.title,url:origin+a.url})
  let data
  if (name==='search') {
    const fuse = new Fuse(articles,{
      ignoreLocation:true, threshold:0.33,
      keys:[{name:'title',weight:5},{name:'tags',weight:3},{name:'categories',weight:2},{name:'body',weight:1}]
    })
    data = {results:fuse.search(args.query.trim(),{limit:20}).map(hit=>summary(hit.item))}
  } else {
    const a = articles.find(item=>summary(item).id===args.id)
    if (!a) return {isError:true,content:[{type:'text',text:'Unknown article ID.'}]}
    data = {...summary(a),text:a.body,metadata:{categories:a.categories,tags:a.tags,created:a.created,updated:a.updated}}
  }
  return {content:[{type:'text',text:JSON.stringify(data)}],structuredContent:data}
}
