{
  const system = matchMedia('(prefers-color-scheme: dark)')
  let choice
  try { choice = localStorage.getItem('wiki-theme') } catch {}
  function applyTheme() {
    const theme = choice || (system.matches ? 'dark' : 'light')
    document.documentElement.dataset.theme = theme
    document.querySelector('#theme')?.setAttribute('aria-pressed',theme === 'dark')
  }
  applyTheme()
  system.addEventListener('change',applyTheme)
  document.addEventListener('DOMContentLoaded',()=>{
    applyTheme()
    const toggle = document.querySelector('#theme')
    if (!toggle) return
    toggle.onclick = ()=>{
      choice = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark'
      applyTheme()
      try { localStorage.setItem('wiki-theme',choice) } catch {}
    }
  })
}
