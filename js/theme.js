import { KEYS, read, write } from './storage.js'

const ICON = (body) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${body}</svg>`
const SUN = ICON('<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>')
const MOON = ICON('<path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/>')

const current = () => (document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light')

function paint(button) {
  const dark = current() === 'dark'
  button.innerHTML = dark ? SUN : MOON
  button.setAttribute('aria-pressed', String(dark))
  button.setAttribute('aria-label', 'الوضع الداكن')
  button.title = dark ? 'التبديل إلى الوضع الفاتح' : 'التبديل إلى الوضع الداكن'
}

export function bindThemeToggle(button) {
  paint(button)
  button.addEventListener('click', () => {
    const next = current() === 'dark' ? 'light' : 'dark'
    document.documentElement.dataset.theme = next
    write(KEYS.theme, next)
    paint(button)
  })
  window.addEventListener('storage', (e) => {
    if (e.key !== KEYS.theme) return
    document.documentElement.dataset.theme = read(KEYS.theme, 'light')
    paint(button)
  })
}
