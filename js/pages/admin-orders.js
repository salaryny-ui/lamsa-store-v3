import { $, escapeHtml, formatPrice, emptyState, toast, params } from '../ui.js'
import { ORDER_STATUSES } from '../config.js'
import { listOrders } from '../services/orders.js'
import { renderAdmin } from '../admin/layout.js'
import { createView } from '../admin/view.js'
import { paginate, pager } from '../admin/pagination.js'
import { downloadCsv } from '../admin/csv.js'
import { formatDate, statusChip, statusSelect, handleStatusChange, openOrder } from '../admin/order-view.js'

function start() {
  const query = params()
  const state = {
    status: query.get('status') in ORDER_STATUSES ? query.get('status') : 'all',
    q: query.get('q') ?? '',
    page: Number(query.get('page')) || 1,
  }
  const root = $('[data-orders]')
  const tabs = $('[data-tabs]')
  const search = $('#order-search')
  search.value = state.q

  const filtered = (orders) => {
    const q = state.q.trim().toLowerCase()
    return orders
      .filter((o) => (state.status === 'all' || o.status === state.status)
        && `${o.id} ${o.customer.name} ${o.customer.phone}`.toLowerCase().includes(q))
      .sort((a, b) => b.date.localeCompare(a.date))
  }

  function syncUrl() {
    const url = new URLSearchParams()
    if (state.status !== 'all') url.set('status', state.status)
    if (state.q.trim()) url.set('q', state.q.trim())
    if (state.page > 1) url.set('page', state.page)
    history.replaceState(null, '', url.size ? `?${url}` : location.pathname)
  }

  const view = createView(root, listOrders, (orders) => {
    const counts = orders.reduce((acc, o) => ({ ...acc, [o.status]: (acc[o.status] ?? 0) + 1 }), { all: orders.length })
    const focused = tabs.contains(document.activeElement) ? document.activeElement.dataset.tab : null
    tabs.innerHTML = [['all', 'الكل'], ...Object.entries(ORDER_STATUSES).map(([key, s]) => [key, s.label])]
      .map(([key, label]) => `<button type="button" class="filter" data-tab="${key}" aria-pressed="${key === state.status}">${label} <span>${counts[key] ?? 0}</span></button>`).join('')
    if (focused) tabs.querySelector(`[data-tab="${focused}"]`).focus()

    const list = filtered(orders)
    const result = paginate(list, state.page)
    state.page = result.page
    syncUrl()

    if (!list.length) {
      root.innerHTML = emptyState({
        icon: 'search',
        title: orders.length ? 'لا توجد طلبات مطابقة' : 'لا توجد طلبات بعد',
        text: orders.length ? 'جرّب حالة أخرى أو امسح كلمة البحث.' : 'ستظهر هنا طلبات المتجر فور وصولها.',
      })
      return
    }

    root.innerHTML = `<div class="table-wrap"><table class="table">
        <caption class="sr-only">قائمة الطلبات</caption>
        <thead><tr><th scope="col">رقم الطلب</th><th scope="col">العميل</th><th scope="col">التاريخ</th><th scope="col">القطع</th><th scope="col">الإجمالي</th><th scope="col">الحالة</th><th scope="col">تغيير الحالة</th><th scope="col"><span class="sr-only">إجراءات</span></th></tr></thead>
        <tbody>${result.items.map((o) => `<tr>
          <td data-label="رقم الطلب"><bdi><b>${escapeHtml(o.id)}</b></bdi></td>
          <td data-label="العميل">${escapeHtml(o.customer.name)}</td>
          <td data-label="التاريخ">${formatDate(o.date)}</td>
          <td data-label="القطع">${o.totals.count}</td>
          <td data-label="الإجمالي"><b>${formatPrice(o.totals.total)}</b></td>
          <td data-label="الحالة">${statusChip(o.status)}</td>
          <td data-label="تغيير الحالة">${statusSelect(o)}</td>
          <td class="cell-actions"><button type="button" class="btn btn-outline btn-sm" data-view="${escapeHtml(o.id)}" data-focus="view-${escapeHtml(o.id)}">التفاصيل</button></td>
        </tr>`).join('')}</tbody>
      </table></div>${pager(result)}`
  }, 'جارٍ تحميل الطلبات…')

  tabs.addEventListener('click', (e) => {
    const tab = e.target.closest('[data-tab]')
    if (!tab) return
    Object.assign(state, { status: tab.dataset.tab, page: 1 })
    view.paint()
  })
  search.addEventListener('input', () => {
    Object.assign(state, { q: search.value, page: 1 })
    view.paint()
  })
  $('[data-filter-form]').addEventListener('submit', (e) => e.preventDefault())

  root.addEventListener('click', (e) => {
    const page = e.target.closest('button[data-page]')
    const details = e.target.closest('[data-view]')
    if (page) {
      state.page = Number(page.dataset.page)
      view.paint()
    }
    if (details) openOrder(details.dataset.view)
  })
  root.addEventListener('change', (e) => {
    const select = e.target.closest('[data-status]')
    if (select) handleStatusChange(select)
  })

  $('[data-export]').addEventListener('click', () => {
    const list = view.data ? filtered(view.data) : []
    if (!list.length) return toast('لا توجد طلبات لتصديرها', { type: 'error' })
    downloadCsv(`lamsa-orders-${new Date().toISOString().slice(0, 10)}.csv`, [
      ['رقم الطلب', 'التاريخ', 'العميل', 'الجوال', 'المدينة', 'الحالة', 'عدد القطع', 'الإجمالي (₪)', 'المنتجات'],
      ...list.map((o) => [o.id, o.date.slice(0, 10), o.customer.name, o.customer.phone, o.customer.city, ORDER_STATUSES[o.status].label, o.totals.count, o.totals.total, o.items.map((i) => `${i.name} × ${i.qty}`).join(' | ')]),
    ])
    toast(`تم تصدير ${list.length} طلب إلى ملف CSV`)
  })

  if (query.get('order')) openOrder(query.get('order'))
}

if (renderAdmin('admin-orders')) start()
