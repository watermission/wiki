async function directory() {
  const $ = selector => document.querySelector(selector)
  const expand = $('#expand')
  expand.onclick = ()=>{
    const closed = $('#choices').classList.toggle('hidden')
    expand.setAttribute('aria-expanded', !closed)
    expand.textContent = closed ? 'Filters ▾' : 'Filters ▴'
  }
  const form = $('form[role=search]')
  const query = form.elements.q
  const sort = $('#sort')
  const boxes = [...document.querySelectorAll('input[type=checkbox]')]
  const cards = new Map([...document.querySelectorAll('.card')].map(el=>[el.dataset.url,el]))
  const items = await (await fetch('/wiki.json')).json()
  const fuse = new Fuse(items,{
    ignoreLocation:true, threshold:0.33,
    keys:[{name:'title',weight:5},{name:'tags',weight:3},{name:'categories',weight:2},{name:'body',weight:1}]
  })

  function render() {
    const params = new URLSearchParams(location.search)
    const q = params.get('q') || ''
    if (query.value.trim() !== q) query.value = q
    boxes.forEach(box=>box.checked = params.getAll(box.name).includes(box.value))
    sort.querySelector('[value=rank]').hidden = !q
    sort.value = params.get('sort') || (q?'rank':'az')
    if (!sort.value || (!q && sort.value==='rank')) sort.value = 'az'
    const hits = q ? fuse.search(q).map(hit=>hit.item) : items
    const results = hits.filter(item=>['categories','tags'].every(key=>
      !params.has(key) || params.getAll(key).some(v=>item[key].includes(v))))
    const compare = {
      az:(a,b)=>a.title.localeCompare(b.title),
      za:(a,b)=>b.title.localeCompare(a.title),
      new:(a,b)=>b.created.localeCompare(a.created),
      old:(a,b)=>a.created.localeCompare(b.created)
    }
    if (sort.value !== 'rank') results.sort(compare[sort.value])
    $('#articles').replaceChildren(...results.map(item=>cards.get(item.url)))
    $('#empty').hidden = !!results.length
    $('#count').textContent = (q || params.has('tags') || params.has('categories')?'Results':'All articles')+' ('+results.length+')'
  }

  function update(replace=false) {
    const params = new URLSearchParams()
    const q = query.value.trim()
    if (q) params.set('q',q)
    boxes.filter(box=>box.checked).forEach(box=>params.append(box.name,box.value))
    const previous = new URLSearchParams(location.search)
    if (sort.value==='rank' && !q) sort.value='az'
    if (q && !previous.has('q') && sort.value==='az') sort.value='rank'
    if (sort.value !== (q?'rank':'az')) params.set('sort',sort.value)
    history[replace?'replaceState':'pushState'](null,'',params.size?'/?'+params:'/')
    render()
  }
  query.oninput = ()=>update(true)
  form.onsubmit = event=>{ event.preventDefault(); update(true) }
  for (const input of [...boxes,sort]) input.onchange = ()=>update()
  document.querySelectorAll('[data-clear]').forEach(button=>button.onclick = ()=>{
    form.reset()
    boxes.forEach(box=>box.checked=false)
    sort.value='az'
    update()
  })
  window.addEventListener('popstate',render)
  render()
}
directory().catch(error=>{
  document.querySelector('#error').hidden=false
  console.error(error)
})
