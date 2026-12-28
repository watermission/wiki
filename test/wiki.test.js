import assert from 'node:assert/strict'
import fs from 'node:fs'
import test from 'node:test'

const read = path => fs.readFileSync('_site'+path,'utf8')
const articles = JSON.parse(read('/wiki.json'))

test('each Markdown file appears in the directory and exports',()=>{
  const files = fs.readdirSync('src/wiki').filter(name=>name.endsWith('.md'))
  assert.deepEqual(articles.map(a=>a.raw).sort(),files.map(f=>'/wiki/'+f).sort())
  for (const article of articles) {
    assert.ok(read('/index.html').includes('href="'+article.url+'"'))
    assert.ok(read('/sitemap.xml').includes(article.url+'</loc>'))
    assert.ok(read('/llms.txt').includes(article.raw+')'))
    assert.ok(read('/llms-full.txt').includes(article.body))
    assert.equal(read(article.raw),fs.readFileSync('src'+article.raw,'utf8'))
    const html = read(article.url+'index.html')
    for (const {id} of article.toc) {
      assert.ok(html.includes('href="#'+id+'"'))
      assert.ok(html.includes('id="'+id+'"'))
    }
  }
})
