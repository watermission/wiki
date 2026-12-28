const favoriteStatus = document.querySelector('#favorite-status')
for (const button of document.querySelectorAll('[data-favorite]')) {
  button.hidden = false
  button.onclick = async ()=>{
    const selected = button.getAttribute('aria-pressed') !== 'true'
    button.disabled = true
    favoriteStatus.hidden = true
    try {
      const response = await fetch('/favorites/',{
        method:'PUT',headers:{'Content-Type':'application/json'},redirect:'error',
        body:JSON.stringify({url:button.dataset.favorite,selected})
      })
      if (response.status !== 204) throw Error()
      button.setAttribute('aria-pressed',String(selected))
      button.dataset.tooltip = selected ? 'Remove from favorites' : 'Add to favorites'
      const row = button.closest('[data-favorite-row]')
      if (row && !selected) {
        const target = row.nextElementSibling.querySelector('button') || row.previousElementSibling?.querySelector('button')
        row.remove()
        document.querySelector('#favorites-empty').hidden = !!document.querySelector('[data-favorite-row]')
        const focusTarget = target || document.querySelector('#favorites-empty a')
        focusTarget.focus()
      }
    } catch {
      favoriteStatus.textContent = 'Could not update favorites. Refresh the page and try again.'
      favoriteStatus.hidden = false
    } finally {
      button.disabled = false
    }
  }
}
window.addEventListener('pageshow',event=>{ if (event.persisted) location.reload() })
