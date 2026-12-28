import { $, escapeHtml, formatPrice, toast } from '../ui.js'
import { requireUser, logout } from '../auth.js'
import { bindThemeToggle } from '../theme.js'
import { KEYS, read, write } from '../storage.js'
import { getSource, refresh } from '../data/store.js'
import { listProducts } from '../services/products.js'
import { listOrders } from '../services/orders.js'
import { ICONS } from './icons.js'
import { confirmDialog } from './dialog.js'

const NAV = [
  { href: 'admin.html', label: 'لوحة المعلومات', page: 'admin', icon: 'dashboard' },
  { href: 'admin-products.html', label: 'المنتجات', page: 'admin-products', icon: 'box' },
  { href: 'admin-orders.html', label: 'الطلبات', page: 'admin-orders', icon: 'orders' },
  { href: 'index.html', label: 'عرض المتجر', page: 'store', icon: 'store' },
]

function sidebarHtml(page) {
  return `
    <a href="admin.html" class="sidebar-brand">
      <img src="images/logo.svg" alt="" width="44" height="44">
      <span class="label"><b>لمسة</b><small>لوحة التحكم</small></span>
    </a>
    <nav aria-label="أقسام لوحة التحكم"><ul>${NAV.map((l) => `
      <li><a href="${l.href}" title="${l.label}"${l.page === page ? ' aria-current="page"' : ''}>
        ${ICONS[l.icon]}<span class="label">${l.label}</span>${l.page === 'admin-orders' ? '<span class="nav-badge" data-pending hidden></span>' : ''}
      </a></li>`).join('')}
    </ul></nav>
    <div class="sidebar-foot">
      <p class="source label" data-source></p>
      <button type="button" class="side-btn" data-reset hidden title="إعادة ضبط البيانات التجريبية">${ICONS.refresh}<span class="label">إعادة ضبط البيانات</span></button>
      <button type="button" class="side-btn" data-logout title="تسجيل الخروج">${ICONS.logout}<span class="label">تسجيل الخروج</span></button>
    </div>`
}

function topbarHtml(user) {
  return `
    <button type="button" class="icon-btn" data-toggle-sidebar aria-controls="sidebar">${ICONS.menu}</button>
    <form class="search global-search" role="search" data-global-search>
      <label for="admin-search" class="sr-only">بحث في المنتجات والطلبات</label>
      ${ICONS.search}
      <input id="admin-search" type="search" class="input" placeholder="ابحث عن منتج أو طلب…" autocomplete="off">
      <div class="search-results" data-results hidden></div>
    </form>
    <button type="button" class="icon-btn" data-refresh aria-label="تحديث البيانات" title="تحديث البيانات">${ICONS.refresh}</button>
    <button type="button" class="icon-btn" data-theme-toggle></button>
    <div class="admin-user">
      <span class="avatar" aria-hidden="true">${escapeHtml(user.name.trim()[0])}</span>
      <span class="admin-name"><b>${escapeHtml(user.name)}</b><small>حساب تجريبي</small></span>
    </div>`
}

function bindSidebar() {
  const app = $('.admin-app')
  const sidebar = $('#sidebar')
  const toggle = $('[data-toggle-sidebar]')
  const backdrop = $('[data-backdrop]')
  const desktop = matchMedia('(min-width: 64rem)')
  let drawerOpen = false

  function apply() {
    const collapsed = read(KEYS.sidebar, false)
    const open = desktop.matches ? !collapsed : drawerOpen
    app.classList.toggle('is-collapsed', desktop.matches && collapsed)
    app.classList.toggle('is-drawer-open', !desktop.matches && drawerOpen)
    backdrop.hidden = desktop.matches || !drawerOpen
    sidebar.inert = !desktop.matches && !drawerOpen
    $('.admin-main').inert = !desktop.matches && drawerOpen
    toggle.setAttribute('aria-expanded', String(open))
    toggle.setAttribute('aria-label', open ? 'إغلاق القائمة الجانبية' : 'فتح القائمة الجانبية')
  }

  function setDrawer(open) {
    drawerOpen = open
    apply()
    if (open) sidebar.querySelector('a').focus()
    else toggle.focus()
  }

  toggle.addEventListener('click', () => {
    if (!desktop.matches) return setDrawer(!drawerOpen)
    write(KEYS.sidebar, !read(KEYS.sidebar, false))
    apply()
  })
  backdrop.addEventListener('click', () => setDrawer(false))
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && drawerOpen && !desktop.matches) setDrawer(false) })
  desktop.addEventListener('change', () => { drawerOpen = false; apply() })
  apply()
}

function bindSearch() {
  const form = $('[data-global-search]')
  const input = $('#admin-search')
  const results = $('[data-results]')

  async function search() {
    const q = input.value.trim().toLowerCase()
    if (!q) {
      results.hidden = true
      return
    }
    try {
      const [products, orders] = await Promise.all([listProducts(), listOrders()])
      const foundProducts = products.filter((p) => p.name.toLowerCase().includes(q)).slice(0, 5)
      const foundOrders = orders.filter((o) => `${o.id} ${o.customer.name}`.toLowerCase().includes(q)).slice(0, 5)
      results.innerHTML = [
        foundProducts.length ? `<p>المنتجات</p>${foundProducts.map((p) => `<a href="admin-products.html?edit=${p.id}">${escapeHtml(p.name)}<small>${formatPrice(p.price)}</small></a>`).join('')}` : '',
        foundOrders.length ? `<p>الطلبات</p>${foundOrders.map((o) => `<a href="admin-orders.html?order=${encodeURIComponent(o.id)}"><bdi>${escapeHtml(o.id)}</bdi><small>${escapeHtml(o.customer.name)}</small></a>`).join('')}` : '',
      ].join('') || '<p>لا توجد نتائج</p>'
      results.hidden = false
    } catch (error) {
      results.innerHTML = `<p>${escapeHtml(error.message)}</p>`
      results.hidden = false
    }
  }

  input.addEventListener('input', search)
  input.addEventListener('focus', search)
  form.addEventListener('submit', (e) => {
    e.preventDefault()
    results.querySelector('a')?.click()
  })
  form.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') return
    results.hidden = true
    input.focus()
  })
  form.addEventListener('focusout', (e) => { if (!form.contains(e.relatedTarget)) results.hidden = true })
}

async function updatePending() {
  try {
    const count = (await listOrders()).filter((o) => o.status === 'pending').length
    const badge = $('[data-pending]')
    badge.textContent = count
    badge.hidden = count === 0
    badge.setAttribute('aria-label', `${count} طلب قيد الانتظار`)
  } catch { /* تظهر رسالة الخطأ في محتوى الصفحة */ }
}

export function renderAdmin(page) {
  const user = requireUser()
  if (!user) return null

  $('#sidebar').innerHTML = sidebarHtml(page)
  $('[data-topbar]').innerHTML = topbarHtml(user)
  bindSidebar()
  bindSearch()
  bindThemeToggle($('[data-theme-toggle]'))

  $('[data-logout]').addEventListener('click', () => {
    logout()
    location.assign('index.html')
  })

  $('[data-refresh]').addEventListener('click', async () => {
    try {
      await Promise.all([refresh('categories'), refresh('products'), refresh('orders')])
      window.dispatchEvent(new CustomEvent('lamsa:data', { detail: {} }))
      toast('تم تحديث البيانات')
    } catch (error) {
      toast(error.message, { type: 'error' })
    }
  })

  getSource().then((source) => {
    $('[data-source]').textContent = source.mode === 'server' ? '● مصدر البيانات: JSON Server' : '● مصدر البيانات: تخزين المتصفح'
    if (source.mode !== 'local') return
    const reset = $('[data-reset]')
    reset.hidden = false
    reset.addEventListener('click', async () => {
      if (!(await confirmDialog({ title: 'إعادة ضبط البيانات', message: 'ستُحذف كل تعديلاتك وطلباتك التجريبية وتعود البيانات الأصلية.', confirmLabel: 'أعد الضبط' }))) return
      source.reset()
      location.reload()
    })
  }).catch(() => {})

  updatePending()
  window.addEventListener('lamsa:data', updatePending)
  return user
}
