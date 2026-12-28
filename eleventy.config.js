import { build } from 'esbuild'
import { neonAuth } from './scripts/neon-auth.mjs'
import { execFile } from 'node:child_process'
import fs from 'node:fs'
import { md, iso, summarize, exportsFor, wikiFilters } from './scripts/articles.mjs'
import postcss from 'postcss'
import imports from 'postcss-import'
import tailwind from 'tailwindcss'

const origin = new URL(process.env.SITE_URL || 'http://localhost:8080').origin
export default function(config) {
  config.setServerOptions({
    portReassignmentRetryCount: 0,
    middleware: [neonAuth()],
    messageOnStart({ localhostUrl }) {
      execFile('xdg-open', [localhostUrl], error => {
        if (error) console.warn('Open the wiki manually at ' + localhostUrl)
      })
      return 'Server at ' + localhostUrl
    }
  })
  config.setLibrary('md',md)
  config.addPassthroughCopy({'vendor/fuse.cjs':'vendor/fuse.min.js',public:'/', 'src/assets/js':'js','src/wiki/*.md':'wiki'})
  config.addWatchTarget('src/assets')
  config.addWatchTarget('scripts/oauth-client.js')
  config.addWatchTarget('scripts/editor')
  config.on('eleventy.before',async ()=>{
    await build({entryPoints:['scripts/oauth-client.js'],bundle:true,minify:true,outfile:'_site/js/oauth.js'})
    await build({entryPoints:['scripts/editor/editor.js'],bundle:true,minify:true,outfile:'_site/js/editor.js'})
    const from = 'src/assets/css/app.css'
    const result = await postcss([imports(),tailwind('./tailwind.config.cjs')])
      .process(fs.readFileSync(from,'utf8'),{from})
    fs.mkdirSync('_site/css',{recursive:true})
    fs.writeFileSync('_site/css/app.css',result.css)
  })
  config.addCollection('articles',api=>{
    const items = api.getFilteredByGlob('src/wiki/*.md').map(page=>{
      const {title,categories,tags,created,updated} = page.data
      const body = page.rawInput.trim()
      return summarize({title,categories,tags,created:iso(created),updated:updated?iso(updated):null,
        url:page.url,raw:'/wiki/'+page.fileSlug+'.md',body,revision:0})
    }).sort((a,b)=>a.title.localeCompare(b.title))
    for (const [name,text] of Object.entries(exportsFor(items,origin))) {
      fs.writeFileSync('_site/'+name,text)
    }
    return items
  })
  wikiFilters(config)
  return {dir:{input:'src'},templateFormats:['njk','md'],markdownTemplateEngine:false}
}
