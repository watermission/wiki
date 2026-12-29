import assert from 'node:assert/strict'
import fs from 'node:fs'
import { JSDOM } from 'jsdom'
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

test('directory filters can be removed individually without losing search or sorting',async t=>{
  const article = articles.find(item=>item.categories.length && item.tags.length)
  const {window} = new JSDOM(read('/index.html'),{url:'https://wiki.example.org/',runScripts:'outside-only'})
  t.after(()=>window.close())
  const $ = selector=>window.document.querySelector(selector)
  window.fetch = async ()=>Response.json(articles)
  window.eval(read('/vendor/fuse.min.js'))
  window.eval(read('/js/blocks/search.js'))
  await new Promise(resolve=>setImmediate(resolve))
  assert.ok($('#active-filters').hidden)
  $('#expand').click()
  assert.equal($('#expand').getAttribute('aria-expanded'),'true')
  const search = $('input[name=q]')
  search.value = article.title
  search.dispatchEvent(new window.Event('input'))
  assert.equal($('#sort summary span').textContent,'Sort by Relevance')
  $('#sort summary').click()
  $('[data-sort=new]').click()
  assert.equal($('#sort summary span').textContent,'Sort by Newest')
  assert.equal($('[data-sort=new]').getAttribute('aria-pressed'),'true')
  assert.ok($('#active-filters').hidden)
  const select = key=>[...window.document.querySelectorAll('input[name='+key+']')]
    .find(input=>input.value===article[key][0])
  for (const key of ['categories','tags']) {
    select(key).closest('label.chip').click()
    assert.ok(select(key).checked)
  }
  assert.equal($('#active-filters').hidden,false)
  assert.equal($('#filter-chips').childElementCount,2)
  assert.equal($('#count').textContent,String($('#articles').childElementCount))
  assert.equal($('#active-filters').lastElementChild,$('#clear-filters'))
  assert.ok($('#articles').querySelector('[data-url="'+article.url+'"]'))
  $('#active-filters button').click()
  const params = new URLSearchParams(window.location.search)
  assert.equal(params.get('q'),article.title)
  assert.equal(params.get('sort'),'new')
  assert.equal(params.get('tags'),article.tags[0])
  assert.equal(params.has('categories'),false)
  assert.equal(select('categories').checked,false)
  assert.equal(window.document.activeElement,$('#active-filters button'))
  $('#clear-filters').click()
  assert.ok($('#active-filters').hidden)
  assert.equal(select('tags').checked,false)
  assert.equal(search.value,article.title)
  assert.equal(new URLSearchParams(window.location.search).get('sort'),'new')
  assert.equal(window.document.activeElement,search)
  $('[data-clear]').click()
  assert.equal(window.location.search,'')
  assert.ok($('#active-filters').hidden)
  assert.equal($('#articles').childElementCount,articles.length)
  assert.equal($('#count').textContent,String(articles.length))
})
