import { sourceArticles } from './wiki-store.mjs'
import { createRequire } from 'node:module'

// Load the same vendored UMD build as the directory, without executing user content.
const require = createRequire(import.meta.url)
const Fuse = require('../vendor/fuse.cjs')

const definitions = [
  ['search','query','Search the Water Mission Marketing Wiki for relevant articles.'],
  ['fetch','id','Return the full Markdown of one wiki article using its search result ID.']
]
export const tools = definitions.map(([name,key,description])=>({
  name, description,
  inputSchema:{type:'object',properties:{[key]:{type:'string',minLength:1,maxLength:512}},required:[key],additionalProperties:false},
  annotations:{readOnlyHint:true,destructiveHint:false,idempotentHint:true,openWorldHint:false}
}))

export async function callTool({name,arguments:args}={},origin,read=sourceArticles) {
  const key = definitions.find(row=>row[0]===name)?.[1]
  if (!key || !args || Object.keys(args).length!==1 || typeof args[key] !=='string' ||
      !args[key].trim() || args[key].length>512) return null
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
