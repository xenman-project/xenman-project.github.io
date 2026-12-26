// On small screens the links of the top bar open from a button. Without this script they stay visible.
(() => {
  const bar = document.querySelector('.topbar')
  const button = bar?.querySelector('.menu-button')
  if (!button) return
  const set = (open) => {
    bar.classList.toggle('open', open)
    button.setAttribute('aria-expanded', String(open))
  }
  bar.classList.add('has-menu')
  button.addEventListener('click', () => set(!bar.classList.contains('open')))
  bar.querySelector('.nav').addEventListener('click', (e) => { if (e.target.closest('a')) set(false) })
  document.addEventListener('click', (e) => { if (!bar.contains(e.target)) set(false) })
  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape' || !bar.classList.contains('open')) return
    set(false)
    button.focus()
  })
})()
