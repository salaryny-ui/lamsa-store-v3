import { PAGE_SIZE } from '../config.js'
import { ICONS } from './icons.js'

export function paginate(list, page, size = PAGE_SIZE) {
  const pages = Math.max(1, Math.ceil(list.length / size))
  const current = Math.min(Math.max(1, page), pages)
  const start = (current - 1) * size
  return { items: list.slice(start, start + size), page: current, pages, from: list.length ? start + 1 : 0, to: Math.min(start + size, list.length), total: list.length }
}

export function pager({ page, pages, from, to, total }) {
  const numbers = Array.from({ length: pages }, (_, i) => i + 1)
    .filter((n) => n === 1 || n === pages || Math.abs(n - page) <= 1)
  const buttons = numbers.map((n, i) => `${i && n - numbers[i - 1] > 1 ? '<span aria-hidden="true">…</span>' : ''}
    <button type="button" data-page="${n}" data-focus="page-${n}" aria-label="الصفحة ${n}"${n === page ? ' aria-current="page"' : ''}>${n}</button>`).join('')
  return `<div class="pager">
    <p>عرض ${from}–${to} من ${total}</p>
    ${pages > 1 ? `<nav aria-label="ترقيم الصفحات">
      <button type="button" data-page="${page - 1}" data-focus="page-prev" aria-label="السابق"${page === 1 ? ' disabled' : ''}>${ICONS.prev}</button>
      ${buttons}
      <button type="button" data-page="${page + 1}" data-focus="page-next" aria-label="التالي"${page === pages ? ' disabled' : ''}>${ICONS.next}</button>
    </nav>` : ''}
  </div>`
}
