async function directory() {
  const $ = selector => document.querySelector(selector)
  const expand = $('#expand')
  expand.onclick = ()=>{
    const closed = $('#choices').classList.toggle('hidden')
    expand.setAttribute('aria-expanded', !closed)
    expand.querySelector('span').textContent = closed ? 'Show filters' : 'Hide filters'
  }
  const form = $('form[role=search]')
  const query = form.elements.q
  const sort = $('#sort')
  const options = [...sort.querySelectorAll('[data-sort]')]
  let order = 'az'
  function closeSort() {
    sort.open = false
    sort.querySelector('summary').focus()
  }
  sort.onkeydown = event=>{
    if (event.key==='Escape' && sort.open) closeSort()
  }
  document.addEventListener('pointerdown',event=>{
    if (!sort.contains(event.target)) sort.open = false
  })
  sort.addEventListener('focusout',event=>{
    if (event.relatedTarget && !sort.contains(event.relatedTarget)) sort.open = false
  })
  const boxes = [...document.querySelectorAll('#choices input[type=checkbox]')]
  const active = $('#filter-chips')
  const cards = new Map([...document.querySelectorAll('.card')].map(el=>[el.dataset.url,el]))
  const items = await (await fetch('/wiki.json')).json()
  const fuse = new Fuse(items,{
    ignoreLocation:true, threshold:0.33,
    keys:[{name:'title',weight:5},{name:'tags',weight:3},{name:'categories',weight:2},{name:'body',weight:1}]
  })

  function renderFilters(params) {
    active.replaceChildren()
    for (const [key,value] of params) {
      if (key!=='categories' && key!=='tags') continue
      const button = document.createElement('button')
      button.type = 'button'
      button.className = 'active-filter'
      button.textContent = value
      button.setAttribute('aria-label','Remove '+value+' filter')
      button.onclick = ()=>{
        const index = [...active.children].indexOf(button)
        params.delete(key,value)
        history.pushState(null,'',params.size?'/?'+params:'/')
        render()
        const next = active.children[index] || active.lastElementChild || query
        next.focus()
      }
      active.append(button)
    }
    $('#active-filters').hidden = !active.childElementCount
  }

  function render() {
    const params = new URLSearchParams(location.search)
    const q = params.get('q') || ''
    if (query.value.trim() !== q) query.value = q
    boxes.forEach(box=>box.checked = params.getAll(box.name).includes(box.value))
    renderFilters(params)
    sort.querySelector('[data-sort=rank]').hidden = !q
    const requested = params.get('sort') || (q?'rank':'az')
    const selected = options.find(option=>!option.hidden && option.dataset.sort===requested) || options[0]
    order = selected.dataset.sort
    sort.querySelector('summary span').textContent = 'Sort by '+selected.textContent
    for (const option of options) option.setAttribute('aria-pressed',String(option===selected))
    const hits = q ? fuse.search(q).map(hit=>hit.item) : items
    const results = hits.filter(item=>['categories','tags'].every(key=>
      !params.has(key) || params.getAll(key).some(v=>item[key].includes(v))))
    const compare = {
      az:(a,b)=>a.title.localeCompare(b.title),
      za:(a,b)=>b.title.localeCompare(a.title),
      new:(a,b)=>b.created.localeCompare(a.created),
      old:(a,b)=>a.created.localeCompare(b.created)
    }
    if (order !== 'rank') results.sort(compare[order])
    $('#articles').replaceChildren(...results.map(item=>cards.get(item.url)))
    $('#empty').hidden = !!results.length
    $('#count').textContent = results.length
  }

  function update(replace=false) {
    const params = new URLSearchParams()
    const q = query.value.trim()
    if (q) params.set('q',q)
    boxes.filter(box=>box.checked).forEach(box=>params.append(box.name,box.value))
    const previous = new URLSearchParams(location.search)
    if (order==='rank' && !q) order='az'
    if (q && !previous.has('q') && order==='az') order='rank'
    if (order !== (q?'rank':'az')) params.set('sort',order)
    history[replace?'replaceState':'pushState'](null,'',params.size?'/?'+params:'/')
    render()
  }
  query.oninput = ()=>update(true)
  form.onsubmit = event=>{ event.preventDefault(); update(true) }
  for (const input of boxes) input.onchange = ()=>update()
  for (const option of options) option.onclick = ()=>{
    order = option.dataset.sort
    update()
    closeSort()
  }
  function clearFilters() {
    boxes.forEach(box=>box.checked=false)
    update()
    query.focus()
  }
  $('#clear-filters').onclick = clearFilters
  $('[data-clear]').onclick = ()=>{
    form.reset()
    order='az'
    clearFilters()
  }
  window.addEventListener('popstate',render)
  render()
}
directory().catch(error=>{
  document.querySelector('#error').hidden=false
  console.error(error)
})
