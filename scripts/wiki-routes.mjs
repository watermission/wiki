import nunjucks from 'nunjucks'
import { md, wikiFilters, exportsFor } from './articles.mjs'
import { validateEdit } from './wiki-store.mjs'

const templates = new nunjucks.Environment(new nunjucks.FileSystemLoader('src/_includes',{noCache:true}),{autoescape:true})
wikiFilters(templates)

function render(items,article,favorite=false) {
  const data = {favorite,collections:{articles:items},editable:true,page:{url:article?.url},title:article?.title}
  const content = article
    ? templates.render('partials/article.njk',{...data,content:md.render(article.body)})
    : templates.render('partials/directory.njk',data)
  return templates.render('layouts/base.njk',{...data,content})
}

function markdown({title,categories,tags,created,updated,body}) {
  const fields = Object.entries({title,categories,tags,created,updated})
    .filter(([,value])=>value).map(([key,value])=>key+': '+JSON.stringify(value))
  return ['---',...fields,'---','',body,''].join('\n')
}

export async function wikiRoute(req,res,next,store,origin,user) {
  const path = req.url.split('?')[0].replace(/\/index\.html$/,'/')
  const save = req.method==='PUT'
  const exported = ['/wiki.json','/llms-full.txt','/llms.txt'].includes(path)
  const reply = (status,body,type='text/plain')=>{
    res.statusCode = status
    res.setHeader('Content-Type',type+'; charset=utf-8')
    res.setHeader('X-Content-Type-Options','nosniff')
    res.end(req.method==='HEAD'?undefined:body)
  }
  if (!store) return save ? reply(503,'Editing requires a database connection.') : next()
  const favorites = path==='/favorites/'
  if (!favorites && !save && !exported && path!=='/' && !path.startsWith('/wiki/')) return next()
  try {
    const items = await store.articles()
    const article = items.find(a=>a.url===path || a.raw===path)
    if (save) {
      if (!favorites && (!article || article.url!==path)) return reply(404,'Unknown article.')
      const chunks = []
      let length = 0
      for await (const chunk of req) {
        length+=chunk.length
        if (length>450000) return reply(413,'Article too large.')
        chunks.push(chunk)
      }
      let input
      try { input = JSON.parse(Buffer.concat(chunks).toString()) }
      catch { return reply(400,'Invalid request.') }
      if (favorites) {
        if (typeof input?.selected!=='boolean' || !items.some(item=>item.url===input.url)) {
          return reply(400,'Invalid favorite.')
        }
        await store.setFavorite(user.id,input.url,input.selected)
        return reply(204)
      }
      const edit = validateEdit(input)
      if (!edit) return reply(400,'Check the content and labels.')
      if (edit.revision!==article.revision || !await store.save(path,edit,user.id)) {
        return reply(409,'This article has changed. Copy your edits before reloading.')
      }
      return reply(204)
    }
    if (exported) return reply(200,exportsFor(items,origin)[path.slice(1)],path==='/wiki.json'?'application/json':'text/plain')
    if (favorites) {
      const urls = await store.favorites(user.id)
      const content = templates.render('partials/favorites.njk',{items:items.filter(item=>urls.has(item.url))})
      return reply(200,templates.render('layouts/base.njk',{title:'Favorites',content,editable:true,favoritesPage:true}),'text/html')
    }
    if (!article && path!=='/') return next()
    if (path===article?.raw) return reply(200,markdown(article),'text/markdown')
    const selected = article && (await store.favorites(user.id)).has(path)
    return reply(200,render(items,article,selected),'text/html')
  } catch (error) {
    console.error('Wiki storage or rendering failed',error.code || error.name)
    return reply(503,'Wiki temporarily unavailable. Please try again.')
  }
}
