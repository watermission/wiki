import MarkdownIt from 'markdown-it'

export const md = new MarkdownIt()
export const iso = date => new Date(date).toISOString().slice(0,10)

function headings(tokens) {
  const list = []
  tokens.forEach((token,i) => {
    if (token.type !== 'heading_open' || !['h2','h3'].includes(token.tag)) return
    const label = tokens[i+1].content
    const id = 'section-' + (list.length+1)
    token.attrSet('id', id)
    list.push({label,id,level:token.tag})
  })
  return list
}
md.core.ruler.after('inline','anchors',state => { headings(state.tokens) })

export function summarize(article) {
  const tokens = md.parse(article.body,{})
  const intro = tokens.findIndex(t=>t.type==='paragraph_open')
  const excerpt = intro<0?'':tokens[intro+1].content.slice(0,145)
  return {...article, excerpt, toc:headings(tokens)}
}

export function wikiFilters(config) {
  config.addFilter('article',(items,url)=>items.find(a=>a.url===url))
  config.addFilter('options',(items,key)=>[...new Set(items.flatMap(a=>a[key]))].sort()
    .map(label=>({label,count:items.filter(a=>a[key].includes(label)).length})))
  config.addFilter('related',(items,current)=>{
    const score = a=>['categories','tags'].reduce((n,k)=>n+a[k].filter(v=>current[k].includes(v)).length,0)
    return items.filter(a=>a!==current && score(a)).sort((a,b)=>score(b)-score(a)).slice(0,3)
  })
  config.addFilter('pretty',date=>new Date(date).toLocaleDateString('en-US',{dateStyle:'medium',timeZone:'UTC'}))
}

export function exportsFor(items,origin) {
  const files = {}
  const write = (path,text) => { files[path] = text }
  const name = '# Water Mission Marketing Wiki\n\n'
  write('wiki.json', JSON.stringify(items,null,2))
  write('llms.txt',name+'## Articles\n\n'+items.map(a =>
    `- [${a.title}](${origin}${a.raw}): ${a.excerpt}`).join('\n'))
  write('llms-full.txt',name+items.map(a =>
    `## ${a.title}\n\n${origin}${a.url}\n\nCategories: ${a.categories.join(', ')} | Tags: ${a.tags.join(', ')}\n\nCreated: ${a.created}${a.updated?' | Updated: '+a.updated:''}\n\n${a.body}`).join('\n\n---\n\n'))
  write('sitemap.xml','<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+
    [{url:'/'},...items].map(a=>`<url><loc>${origin}${a.url}</loc></url>`).join('\n')+'\n</urlset>')
  return files
}
