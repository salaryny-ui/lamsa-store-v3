import { $, escapeHtml, formatPrice, stockNote, emptyState, params } from '../ui.js'
import { ORDER_STATUSES, PAGE_SIZE } from '../config.js'
import { listProducts } from '../services/products.js'
import { listOrders } from '../services/orders.js'
import { renderAdmin } from '../admin/layout.js'
import { createView } from '../admin/view.js'
import { PERIODS, ordersIn, summarize, salesSeries } from '../admin/stats.js'
import { barChart, bindChart } from '../admin/chart.js'
import { statusChip, formatDate, openOrder } from '../admin/order-view.js'
import { ICONS } from '../admin/icons.js'

const state = { period: params().get('period') in PERIODS ? params().get('period') : '30', table: false }

const tile = (icon, label, value, hint) => `<div class="stat">
  <span class="stat-icon" aria-hidden="true">${ICONS[icon]}</span>
  <div><p class="stat-label">${label}</p><p class="stat-value">${value}</p><p class="stat-hint">${hint}</p></div>
</div>`

const chartTable = (series) => `<div class="table-wrap chart-table"><table class="table compact">
  <thead><tr><th scope="col">الفترة</th><th scope="col">الطلبات</th><th scope="col">المبيعات</th></tr></thead>
  <tbody>${[...series].reverse().map((d) => `<tr><td>${d.title}</td><td>${d.count}</td><td>${formatPrice(d.value)}</td></tr>`).join('')}</tbody>
</table></div>`

function start() {
  const root = $('[data-dashboard]')
  const periods = $('[data-period]')
  periods.innerHTML = Object.entries(PERIODS).map(([id, p]) => `<button type="button" data-days="${id}">${p.label}</button>`).join('')

  const view = createView(root, async () => {
    const [products, orders] = await Promise.all([listProducts(), listOrders()])
    return { products, orders }
  }, ({ products, orders }) => {
    periods.querySelectorAll('button').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.days === state.period)))

    const inPeriod = ordersIn(orders, state.period)
    const s = summarize(products, inPeriod)
    const series = salesSeries(orders, state.period)
    const latest = [...orders].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 5)
    const byMonth = !PERIODS[state.period].days

    root.innerHTML = `
      <div class="stats">
        ${tile('money', 'إجمالي المبيعات', formatPrice(s.sales), 'لا تشمل الطلبات الملغاة')}
        ${tile('orders', 'إجمالي الطلبات', s.orders, `منها ${s.byStatus.pending ?? 0} قيد الانتظار`)}
        ${tile('box', 'إجمالي المنتجات', s.products, `${s.alerts.length} منخفض أو نافد`)}
        ${tile('tag', 'متوسط قيمة الطلب', formatPrice(s.average), PERIODS[state.period].label)}
      </div>

      <div class="dash-grid">
        <section class="panel panel-wide" aria-labelledby="chart-title">
          <div class="panel-head">
            <h2 id="chart-title">المبيعات حسب ${byMonth ? 'الأشهر' : 'الأيام'}</h2>
            <button type="button" class="btn btn-outline btn-sm" data-table data-focus="table-toggle" aria-pressed="${state.table}">${state.table ? 'عرض كرسم' : 'عرض كجدول'}</button>
          </div>
          ${state.table ? chartTable(series) : barChart(series, `مبيعات ${PERIODS[state.period].label}`)}
        </section>

        <section class="panel" aria-labelledby="status-title">
          <div class="panel-head"><h2 id="status-title">الطلبات حسب الحالة</h2></div>
          <ul class="mini-list">${Object.keys(ORDER_STATUSES).map((key) => `
            <li><a href="admin-orders.html?status=${key}" data-focus="st-${key}">${statusChip(key)}<b>${s.byStatus[key] ?? 0}</b></a></li>`).join('')}
          </ul>
        </section>

        <section class="panel panel-wide" aria-labelledby="latest-title">
          <div class="panel-head"><h2 id="latest-title">آخر الطلبات</h2><a href="admin-orders.html" class="link-more">كل الطلبات ${ICONS.arrow}</a></div>
          ${latest.length ? `<div class="table-wrap"><table class="table">
            <thead><tr><th scope="col">رقم الطلب</th><th scope="col">العميل</th><th scope="col">التاريخ</th><th scope="col">الإجمالي</th><th scope="col">الحالة</th><th scope="col"><span class="sr-only">إجراءات</span></th></tr></thead>
            <tbody>${latest.map((o) => `<tr>
              <td data-label="رقم الطلب"><bdi>${escapeHtml(o.id)}</bdi></td>
              <td data-label="العميل">${escapeHtml(o.customer.name)}</td>
              <td data-label="التاريخ">${formatDate(o.date)}</td>
              <td data-label="الإجمالي">${formatPrice(o.totals.total)}</td>
              <td data-label="الحالة">${statusChip(o.status)}</td>
              <td><button type="button" class="btn btn-outline btn-sm" data-view="${escapeHtml(o.id)}" data-focus="view-${escapeHtml(o.id)}">التفاصيل</button></td>
            </tr>`).join('')}</tbody>
          </table></div>` : emptyState({ icon: 'cart', title: 'لا توجد طلبات بعد', text: 'ستظهر هنا طلبات المتجر فور وصولها.', action: { href: 'index.html', label: 'زيارة المتجر' } })}
        </section>

        <section class="panel" aria-labelledby="stock-title">
          <div class="panel-head"><h2 id="stock-title">تنبيهات المخزون</h2></div>
          ${s.alerts.length ? `<ul class="mini-list">${s.alerts.slice(0, PAGE_SIZE).map((p) => `
            <li><a href="admin-products.html?edit=${p.id}" data-focus="al-${p.id}"><img src="${escapeHtml(p.image)}" alt="" width="44" height="44"><span>${escapeHtml(p.name)}</span>${stockNote(p)}</a></li>`).join('')}
          </ul>
          <a href="admin-products.html?stock=low" class="link-more">إدارة المخزون ${ICONS.arrow}</a>` : '<p class="hint">كل المنتجات متوفرة بكميات كافية.</p>'}
        </section>
      </div>`

    bindChart(root, series)
  }, 'جارٍ تحميل الإحصائيات…')

  periods.addEventListener('click', (e) => {
    const button = e.target.closest('[data-days]')
    if (!button) return
    state.period = button.dataset.days
    history.replaceState(null, '', `?period=${state.period}`)
    view.paint()
  })

  root.addEventListener('click', (e) => {
    const details = e.target.closest('[data-view]')
    if (details) openOrder(details.dataset.view)
    if (e.target.closest('[data-table]')) {
      state.table = !state.table
      view.paint()
    }
  })
}

if (renderAdmin('admin')) start()
