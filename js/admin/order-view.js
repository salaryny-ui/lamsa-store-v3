import { escapeHtml, formatPrice, toast } from '../ui.js'
import { ORDER_STATUSES } from '../config.js'
import { changeOrderStatus, listOrders } from '../services/orders.js'
import { listProducts } from '../services/products.js'
import { openDialog, confirmDialog } from './dialog.js'
import { ICONS } from './icons.js'

export const formatDate = (iso) => new Date(iso).toLocaleDateString('ar-EG-u-nu-latn', { day: 'numeric', month: 'short', year: 'numeric' })

export const statusChip = (status) => {
  const { label, icon } = ORDER_STATUSES[status] ?? ORDER_STATUSES.pending
  return `<span class="status status-${status}">${ICONS[icon]}${label}</span>`
}

export const statusSelect = (order, focusKey = `status-${order.id}`) => `
  <select class="input status-select" data-status="${escapeHtml(order.id)}" data-focus="${escapeHtml(focusKey)}" aria-label="حالة الطلب ${escapeHtml(order.id)}">
    ${Object.entries(ORDER_STATUSES).map(([value, s]) => `<option value="${value}"${value === order.status ? ' selected' : ''}>${s.label} — ${s.en}</option>`).join('')}
  </select>`

export async function handleStatusChange(select) {
  const id = select.dataset.status
  const order = (await listOrders()).find((o) => o.id === id)
  const next = select.value
  if (next === 'cancelled') {
    const ok = await confirmDialog({ title: 'إلغاء الطلب', message: `هل تريد إلغاء الطلب <b dir="ltr">${escapeHtml(id)}</b>؟ ستعود كمياته إلى المخزون.`, confirmLabel: 'نعم، ألغِ الطلب' })
    if (!ok) {
      select.value = order.status
      return false
    }
  }
  select.disabled = true
  try {
    await changeOrderStatus(id, next)
    toast(`أصبحت حالة الطلب ${id}: ${ORDER_STATUSES[next].label}`)
    return true
  } catch (error) {
    select.value = order.status
    toast(error.message, { type: 'error' })
    return false
  } finally {
    select.disabled = false
  }
}

export async function openOrder(id) {
  try {
    const [orders, products] = await Promise.all([listOrders(), listProducts()])
    const order = orders.find((o) => o.id === id)
    if (!order) throw new Error('الطلب غير موجود')
    const { customer: c, totals: t } = order
    const lines = order.items.map((item) => {
      const product = products.find((p) => p.id === item.id)
      return `<li>
        <img src="${escapeHtml(product?.image ?? 'images/logo.svg')}" alt="" width="56" height="56">
        <span>${escapeHtml(item.name)}<small>${item.qty} × ${formatPrice(item.price)}${product ? '' : ' — منتج محذوف'}</small></span>
        <b>${formatPrice(item.qty * item.price)}</b>
      </li>`
    }).join('')
    const rows = (list) => list.map(([label, value]) => `<div><dt>${label}</dt><dd>${value}</dd></div>`).join('')

    const dialog = openDialog({
      title: `تفاصيل الطلب <bdi>${escapeHtml(order.id)}</bdi>`,
      body: `
        <div class="order-status-row"><span data-chip>${statusChip(order.status)}</span>${statusSelect(order, 'modal-status')}</div>
        <h3>العميل</h3>
        <dl class="details">${rows([
          ['الاسم', escapeHtml(c.name)],
          ['الجوال', `<bdi dir="ltr">${escapeHtml(c.phone)}</bdi>`],
          ['البريد', `<bdi dir="ltr">${escapeHtml(c.email)}</bdi>`],
          ['العنوان', escapeHtml(`${c.city} — ${c.address}`)],
          ['ملاحظات', escapeHtml(c.notes || '—')],
          ['الدفع', escapeHtml(order.payment)],
          ['التاريخ', formatDate(order.date)],
        ])}</dl>
        <h3>المنتجات (${t.count} قطعة)</h3>
        <ul class="review-list">${lines}</ul>
        <dl class="details">${rows([
          ['المجموع', formatPrice(t.subtotal)],
          ...(t.discount ? [[`خصم ${escapeHtml(t.code)}`, `− ${formatPrice(t.discount)}`]] : []),
          ['الشحن', t.shipping ? formatPrice(t.shipping) : 'مجاني'],
          ['الإجمالي', `<strong>${formatPrice(t.total)}</strong>`],
        ])}</dl>`,
    })

    dialog.addEventListener('change', async (e) => {
      const select = e.target.closest('[data-status]')
      if (select && (await handleStatusChange(select))) dialog.querySelector('[data-chip]').innerHTML = statusChip(select.value)
    })
  } catch (error) {
    toast(error.message, { type: 'error' })
  }
}
