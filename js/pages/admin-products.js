import { $, escapeHtml, formatPrice, emptyState, toast, params } from '../ui.js'
import { STOCK_STATUSES } from '../config.js'
import { stockStatus } from '../stock.js'
import { listProducts, listCategories, deleteProduct } from '../services/products.js'
import { renderAdmin } from '../admin/layout.js'
import { createView } from '../admin/view.js'
import { openProductForm } from '../admin/product-form.js'
import { confirmDialog } from '../admin/dialog.js'
import { paginate, pager } from '../admin/pagination.js'
import { ICONS } from '../admin/icons.js'

const SORTERS = {
  newest: (a, b) => b.id - a.id,
  'price-asc': (a, b) => a.price - b.price,
  'price-desc': (a, b) => b.price - a.price,
  'qty-asc': (a, b) => a.quantity - b.quantity,
  'qty-desc': (a, b) => b.quantity - a.quantity,
}

const normalize = (text) => text.toLowerCase()
  .replace(/[\u064B-\u065F\u0640]/g, '')
  .replace(/[أإآ]/g, 'ا').replace(/ة/g, 'ه').replace(/ى/g, 'ي')
  .trim()

const stockChip = (p) => {
  const status = stockStatus(p)
  const { label, icon } = STOCK_STATUSES[status]
  return `<span class="status stock-${status}">${ICONS[icon]}${label}</span>`
}

function start() {
  const query = params()
  const state = {
    q: query.get('q') ?? '',
    cat: query.get('cat') ?? 'all',
    stock: query.get('stock') in STOCK_STATUSES ? query.get('stock') : 'all',
    sort: query.get('sort') in SORTERS ? query.get('sort') : 'newest',
    page: Number(query.get('page')) || 1,
  }
  const root = $('[data-products]')
  const controls = { q: $('#product-search'), cat: $('#filter-cat'), stock: $('#filter-stock'), sort: $('#sort') }

  controls.stock.innerHTML = '<option value="all">كل حالات المخزون</option>' + Object.entries(STOCK_STATUSES).map(([value, s]) => `<option value="${value}">${s.label}</option>`).join('')
  Object.entries(controls).forEach(([key, el]) => { if (key !== 'cat') el.value = state[key] })

  function syncUrl() {
    const url = new URLSearchParams()
    const defaults = { q: '', cat: 'all', stock: 'all', sort: 'newest', page: 1 }
    Object.entries(state).forEach(([key, value]) => { if (value !== defaults[key]) url.set(key, value) })
    history.replaceState(null, '', url.size ? `?${url}` : location.pathname)
  }

  const view = createView(root, async () => {
    const [products, categories] = await Promise.all([listProducts(), listCategories()])
    return { products, categories }
  }, ({ products, categories }) => {
    if (!controls.cat.options.length) {
      controls.cat.innerHTML = '<option value="all">كل التصنيفات</option>' + categories.map((c) => `<option value="${escapeHtml(c.id)}">${escapeHtml(c.name)}</option>`).join('')
      if (!categories.some((c) => c.id === state.cat)) state.cat = 'all'
      controls.cat.value = state.cat
    }

    const q = normalize(state.q)
    const list = products
      .filter((p) => (state.cat === 'all' || p.category === state.cat)
        && (state.stock === 'all' || stockStatus(p) === state.stock)
        && normalize(p.name).includes(q))
      .sort(SORTERS[state.sort])
    const result = paginate(list, state.page)
    state.page = result.page
    syncUrl()

    $('[data-count]').textContent = `${list.length} من ${products.length} منتج`

    if (!list.length) {
      root.innerHTML = products.length
        ? emptyState({ icon: 'search', title: 'لا توجد نتائج', text: 'لا يوجد منتج يطابق البحث أو الفلاتر الحالية.' }) + '<div class="center"><button type="button" class="btn btn-outline" data-clear data-focus="clear">مسح الفلاتر</button></div>'
        : emptyState({ title: 'لا توجد منتجات بعد', text: 'أضف أول منتج ليظهر في المتجر.' }) + '<div class="center"><button type="button" class="btn btn-primary" data-new data-focus="new">إضافة منتج</button></div>'
      return
    }

    root.innerHTML = `<div class="table-wrap"><table class="table">
        <caption class="sr-only">قائمة المنتجات</caption>
        <thead><tr><th scope="col">المنتج</th><th scope="col">التصنيف</th><th scope="col">السعر</th><th scope="col">الكمية</th><th scope="col">حالة المخزون</th><th scope="col">إجراءات</th></tr></thead>
        <tbody>${result.items.map((p) => `<tr class="row-${stockStatus(p)}">
          <td class="cell-main"><img src="${escapeHtml(p.image)}" alt="" width="52" height="52" loading="lazy"><span>${escapeHtml(p.name)}</span></td>
          <td data-label="التصنيف">${escapeHtml(categories.find((c) => c.id === p.category)?.name ?? '—')}</td>
          <td data-label="السعر"><b>${formatPrice(p.price)}</b></td>
          <td data-label="الكمية">${p.quantity}</td>
          <td data-label="حالة المخزون">${stockChip(p)}</td>
          <td class="cell-actions">
            <a class="icon-btn" href="product.html?id=${p.id}" aria-label="عرض ${escapeHtml(p.name)} في المتجر" title="عرض في المتجر">${ICONS.eye}</a>
            <button type="button" class="icon-btn" data-edit="${p.id}" data-focus="edit-${p.id}" aria-label="تعديل ${escapeHtml(p.name)}" title="تعديل">${ICONS.edit}</button>
            <button type="button" class="icon-btn danger" data-delete="${p.id}" data-focus="delete-${p.id}" aria-label="حذف ${escapeHtml(p.name)}" title="حذف">${ICONS.trash}</button>
          </td>
        </tr>`).join('')}</tbody>
      </table></div>${pager(result)}`
  }, 'جارٍ تحميل المنتجات…')

  async function confirmDelete(id) {
    const product = view.data.products.find((p) => p.id === id)
    const ok = await confirmDialog({ title: 'حذف المنتج', message: `هل أنت متأكد من حذف «${escapeHtml(product.name)}»؟ لا يمكن التراجع عن هذه العملية.`, confirmLabel: 'نعم، احذف' })
    if (!ok) return
    try {
      await deleteProduct(id)
      toast(`تم حذف «${product.name}» بنجاح`)
    } catch (error) {
      toast(`فشل حذف المنتج: ${error.message}`, { type: 'error' })
    }
  }

  const update = (key, value) => {
    state[key] = value
    if (key !== 'page') state.page = 1
    view.paint()
  }
  controls.q.addEventListener('input', () => update('q', controls.q.value))
  for (const key of ['cat', 'stock', 'sort']) controls[key].addEventListener('change', () => update(key, controls[key].value))
  $('[data-filter-form]').addEventListener('submit', (e) => e.preventDefault())
  $('[data-add-product]').addEventListener('click', () => openProductForm())

  root.addEventListener('click', (e) => {
    const t = e.target.closest('button')
    if (!t) return
    if (t.dataset.edit) openProductForm(Number(t.dataset.edit))
    else if (t.dataset.delete) confirmDelete(Number(t.dataset.delete))
    else if (t.dataset.page) update('page', Number(t.dataset.page))
    else if ('new' in t.dataset) openProductForm()
    else if ('clear' in t.dataset) {
      Object.assign(state, { q: '', cat: 'all', stock: 'all', page: 1 })
      controls.q.value = ''
      controls.cat.value = 'all'
      controls.stock.value = 'all'
      view.paint()
    }
  })

  // فتح منتج مباشرة من البحث أو تنبيهات المخزون
  const editId = Number(query.get('edit'))
  if (editId) openProductForm(editId)
}

if (renderAdmin('admin-products')) start()
