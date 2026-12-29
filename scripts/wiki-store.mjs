import { readFile } from 'node:fs/promises'
import { neon } from '@neondatabase/serverless'
import { summarize, iso } from './articles.mjs'

export async function sourceArticles() {
  return JSON.parse(await readFile('_site/wiki.json','utf8'))
}

export function wikiStore(connection, query) {
  if (!connection && !query) return null
  const db = query || neon(connection).query
  let ready
  async function articles() {
    // Keep browser edits separate from the read-only Markdown build.
    ready ??= db(`CREATE TABLE IF NOT EXISTS public.wiki_revisions (
      url text NOT NULL, revision integer NOT NULL, body text NOT NULL,
      categories jsonb NOT NULL, tags jsonb NOT NULL, author_id text NOT NULL,
      saved_at timestamptz NOT NULL DEFAULT now(), PRIMARY KEY (url, revision)
    )`,[]).then(()=>db(`CREATE TABLE IF NOT EXISTS public.wiki_articles (
      url text PRIMARY KEY, title text NOT NULL, categories jsonb NOT NULL,
      tags jsonb NOT NULL, created date NOT NULL, updated date,
      body text NOT NULL, author_id text NOT NULL, saved_at timestamptz NOT NULL DEFAULT now()
    )`,[])).then(()=>true).catch(error=>{ ready = null; throw error })
    await ready
    const [items,changes,created] = await Promise.all([
      sourceArticles(),
      db(`SELECT DISTINCT ON (url) url, revision, body, categories, tags, saved_at
          FROM public.wiki_revisions ORDER BY url, revision DESC`,[]),
      db(`SELECT url,title,categories,tags,created::text,updated::text,body FROM public.wiki_articles`,[])
    ])
    for (const row of created) items.push(summarize({...row,raw:row.url.replace(/\/$/,'.md'),revision:1,
      created:iso(row.created),updated:row.updated?iso(row.updated):null}))
    const latest = new Map(changes.map(row=>[row.url,row]))
    return items.map(item=>{
      const row = latest.get(item.url)
      if (!row) return item
      const {body,categories,tags,revision,saved_at} = row
      return summarize({...item,body,categories,tags,revision,updated:iso(saved_at)})
    })
  }

  async function save(url,{revision,body,categories,tags},author) {
    // Concurrent saves of the same revision race for one primary key.
    const rows = await db(`INSERT INTO public.wiki_revisions
      (url,revision,body,categories,tags,author_id)
      VALUES ($1,$2,$3,$4::jsonb,$5::jsonb,$6)
      ON CONFLICT (url,revision) DO NOTHING RETURNING revision`,
      [url,revision+1,body,JSON.stringify(categories),JSON.stringify(tags),author])
    return rows.length===1
  }
  async function create({url,title,categories,tags,created,updated,body},author) {
    const rows=await db(`INSERT INTO public.wiki_articles
      (url,title,categories,tags,created,updated,body,author_id)
      VALUES ($1,$2,$3::jsonb,$4::jsonb,$5,$6,$7,$8)
      ON CONFLICT (url) DO NOTHING RETURNING url`,
      [url,title,JSON.stringify(categories),JSON.stringify(tags),created,updated||null,body,author])
    return rows.length===1
  }
  let favoritesReady
  async function prepareFavorites() {
    favoritesReady ??= db(`CREATE TABLE IF NOT EXISTS public.wiki_favorites (
      user_id text NOT NULL, url text NOT NULL, PRIMARY KEY (user_id, url)
    )`,[]).then(()=>true).catch(error=>{ favoritesReady = null; throw error })
    await favoritesReady
  }
  async function favorites(userId) {
    await prepareFavorites()
    const rows = await db('SELECT url FROM public.wiki_favorites WHERE user_id=$1',[userId])
    return new Set(rows.map(row=>row.url))
  }
  async function setFavorite(userId,url,selected) {
    await prepareFavorites()
    await db(selected
      ? 'INSERT INTO public.wiki_favorites (user_id,url) VALUES ($1,$2) ON CONFLICT DO NOTHING'
      : 'DELETE FROM public.wiki_favorites WHERE user_id=$1 AND url=$2',[userId,url])
  }
  return {articles,save,create,favorites,setFavorite}
}

export function validateEdit(input) {
  const {revision,body} = input || {}
  if (!Number.isSafeInteger(revision) || revision<0 || typeof body!=='string' ||
      !body.trim() || body.includes('\0') || body.length>100000) return null
  const edit = {revision,body:body.trim()}
  for (const key of ['categories','tags']) {
    const labels = input[key]
    if (!Array.isArray(labels) || labels.length>40) return null
    const unique = new Map()
    for (const label of labels) {
      if (typeof label!=='string' || !label.trim() || label.length>64 || /[\x00-\x1f]/.test(label)) return null
      const keyName = label.trim().toLowerCase()
      if (!unique.has(keyName)) unique.set(keyName,label.trim())
    }
    edit[key] = [...unique.values()]
  }
  return edit
}
