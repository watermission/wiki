import { Editor } from '@tiptap/core'
import StarterKit from '@tiptap/starter-kit'
import MarkdownIt from 'markdown-it'
import { serialize } from './markdown.js'

const dialog = document.querySelector('.editor')
const form = dialog.querySelector('form')
const status = dialog.querySelector('[role=status]')
const open = document.querySelector('#edit-article')
const creating = !open
const rich = dialog.querySelector('#rich-text')
const source = dialog.querySelector('#markdown')
const mode = dialog.querySelector('#source-mode')
const tools = dialog.querySelector('.editor__tools')
const save = form.querySelector('[type=submit]')
const fields = [...dialog.querySelectorAll('[data-key]')]
const md = new MarkdownIt()
let editor, dirty, changed, busy

function chip(button) {
  button.setAttribute('aria-label','Remove '+button.textContent)
  button.onclick = ()=>{
    button.parentElement.querySelector('input').focus()
    button.remove()
    dirty = true
  }
}

function add(field) {
  const input = field.querySelector('input')
  const label = field.match?.() || input.value.trim()
  if (!label) return
  const existing = [...field.querySelectorAll('.chip')]
  if (!existing.some(b=>b.textContent.toLowerCase()===label.toLowerCase())) {
    const button = document.createElement('button')
    button.type = 'button'
    button.className = 'chip'
    button.textContent = label
    chip(button)
    input.before(button)
    dirty = true
  }
  input.value = ''
  field.updateAction?.()
}

for (const field of fields) {
  const initial = field.innerHTML
  field.restore = ()=>{
    field.innerHTML = initial
    field.querySelectorAll('.chip').forEach(chip)
    const input = field.querySelector('input')
    const action = field.querySelector('.editor__add-label')
    if (action) {
      const choices = new Map([...input.list.options].map(({value})=>[value.toLowerCase(),value]))
      field.match = ()=>choices.get(input.value.trim().toLowerCase())
      field.updateAction = ()=>{
        action.disabled = !input.value.trim()
        action.textContent = action.disabled || field.match() ? 'Add' : 'Create'
        action.setAttribute('aria-label',action.textContent+' '+action.dataset.label)
      }
      action.onclick = ()=>{
        add(field)
        input.focus()
      }
      field.addEventListener('focusout',event=>{
        if (!field.contains(event.relatedTarget)) add(field)
      })
    } else input.onblur = ()=>add(field)
    input.oninput = ()=>{
      dirty = true
      field.updateAction?.()
    }
    input.onkeydown = event=>{
      if (!event.isComposing && ['Enter',','].includes(event.key)) {
        event.preventDefault()
        add(field)
      }
    }
  }
}

function toolbar() {
  const controls = [
    ['B','Bold','toggleBold','bold'],['I','Italic','toggleItalic','italic'],
    ['H2','Heading 2','toggleHeading','heading',{level:2}],
    ['H3','Heading 3','toggleHeading','heading',{level:3}],
    ['• List','Bullet list','toggleBulletList','bulletList'],
    ['1. List','Numbered list','toggleOrderedList','orderedList'],
    ['“ ”','Block quote','toggleBlockquote','blockquote'],
    ['Link','Add or remove link','link','link'],
    ['↶','Undo','undo'],['↷','Redo','redo']
  ]
  tools.replaceChildren()
  for (const [label,title,command,active,attrs] of controls) {
    const button = document.createElement('button')
    button.type = 'button'
    button.title = title
    button.setAttribute('aria-label',title)
    button.textContent = label
    button.onmousedown = event=>event.preventDefault()
    button.onclick = ()=>{
      const chain = editor.chain().focus()
      if (command==='link') {
        const href = window.prompt('Enter a URL or leave blank to remove the link.',editor.getAttributes('link').href || '')
        if (href===null) return
        chain.extendMarkRange('link')
        if (!href.trim()) chain.unsetLink().run()
        else if (!chain.setLink({href:href.trim()}).run()) status.textContent = 'Check the link URL.'
      } else chain[command](attrs).run()
    }
    const update = ()=>{
      if (active) button.setAttribute('aria-pressed',editor.isActive(active,attrs))
      else button.disabled = !editor.can()[command]()
    }
    editor.on('transaction',update)
    update()
    tools.append(button)
  }
}

function showSource(enabled) {
  source.hidden = !enabled
  tools.hidden = rich.hidden = enabled
  mode.textContent = enabled ? 'Visual editor' : 'Edit Markdown'
}

function visual() {
  const html = md.render(source.value)
  if (/<(img|table|s)\b/i.test(html)) {
    showSource(true)
    status.textContent = 'Use Markdown to preserve images, tables or strikethrough.'
    return
  }
  editor?.destroy()
  showSource(false)
  editor = new Editor({
    element:rich,
    injectCSS:false,
    extensions:[StarterKit.configure({
      link:{openOnClick:false,autolink:false},strike:false,underline:false,trailingNode:false
    })],
    content:html,
    editorProps:{attributes:{class:'prose',role:'textbox','aria-label':'Article content','aria-multiline':'true'}},
    onUpdate(){ dirty = changed = true }
  })
  changed = false
  toolbar()
}

function body() {
  return source.hidden && changed ? serialize(editor.getJSON()) : source.value
}

source.oninput = ()=>{ dirty = true }
mode.onclick = ()=>{
  status.textContent = ''
  if (source.hidden) {
    source.value = body()
    showSource(true)
  } else visual()
}
function start() {
  for (const field of fields) field.restore()
  status.textContent = ''
  source.value = source.defaultValue
  dirty = false
  if (!creating) dialog.showModal()
  visual()
}
function cancel() {
  if (busy || (dirty && !window.confirm('Discard your changes?'))) return
  dirty = false
  if (creating) location.assign('/')
  else dialog.close()
}
dialog.querySelector('.editor__cancel').onclick = cancel
if (creating) {
  const today = new Date()
  form.elements.created.valueAsNumber = Date.UTC(today.getFullYear(),today.getMonth(),today.getDate())
  form.oninput = ()=>{ dirty = true }
  start()
} else {
  open.hidden = false
  open.onclick = start
  dialog.querySelector('.editor__close').onclick = cancel
  dialog.oncancel = event=>{ event.preventDefault(); cancel() }
  dialog.onclose = ()=>{ editor?.destroy(); editor = null }
}
window.addEventListener('beforeunload',event=>{
  if ((creating || dialog.open) && dirty) {
    event.preventDefault()
    event.returnValue = true
  }
})

form.onsubmit = async event=>{
  event.preventDefault()
  if (busy) return
  const payload = {body:body()}
  if (creating) {
    payload.title = form.elements.title.value.trim()
    payload.created = form.elements.created.value
    if (!payload.title) {
      status.textContent = 'Enter an article title.'
      form.elements.title.focus()
      return
    }
  } else payload.revision = Number(dialog.dataset.revision)
  for (const field of fields) {
    add(field)
    payload[field.dataset.key] = [...field.querySelectorAll('.chip')].map(b=>b.textContent)
  }
  if (!payload.body.trim()) {
    status.textContent = 'Add some content before saving.'
    return
  }
  busy = true
  form.querySelector('.editor__fields').inert = true
  save.disabled = true
  status.textContent = 'Saving…'
  try {
    const response = await fetch(dialog.dataset.url,{
      method:creating?'POST':'PUT',headers:{'Content-Type':'application/json'},body:JSON.stringify(payload),redirect:'error'
    })
    if (creating && response.status===201) {
      const {url} = await response.json()
      dirty = false
      location.replace(url)
      return
    }
    if (response.status===204) {
      dirty = false
      location.reload()
      return
    }
    status.textContent = ({
      400:'Use up to 40 labels per group and 100,000 characters of content.',
      401:'Sign in again in another tab, then retry.',
      403:'Your account does not have access.',
      409:creating?'That article URL is taken. Try a different title.':'Someone else saved changes. Copy your work and reload before editing again.',
      413:'The article is too large.'
    })[response.status] || 'Could not save. Try again.'
  } catch {
    status.textContent = 'Could not connect. Your edits are still here.'
  } finally {
    busy = false
    form.querySelector('.editor__fields').inert = false
    save.disabled = false
  }
}
