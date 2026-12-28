import { $, renderLayout, escapeHtml, stockNote, productThumb, productCard, bindProductActions, withCatalog, emptyState, formatPrice, wishButton, toast, ICONS, params, loadingBlock } from '../ui.js'
import { findProduct, findCategory } from '../api.js'
import { addToCart } from '../cart.js'
import { maxPurchasable } from '../stock.js'

renderLayout('product')

const root = $('[data-product]')

withCatalog(root, ({ categories, products }) => {
  const p = findProduct(products, params().get('id'))
  if (!p) {
    document.title = 'المنتج غير موجود | لمسة'
    root.innerHTML = emptyState({
      icon: 'search',
      title: 'المنتج غير موجود',
      text: 'ربما حُذف هذا المنتج أو أن الرابط غير صحيح.',
      action: { href: 'products.html', label: 'تصفّح المنتجات' },
    })
    $('[data-related-section]').remove()
    return
  }

  const cat = findCategory(categories, p.category)
  document.title = `${p.name} | لمسة`
  $('[data-crumb-current]').textContent = p.name
  $('[data-title]').textContent = p.name

  const max = maxPurchasable(p)
  const catName = escapeHtml(cat?.name ?? 'غير مصنّف')
  const specs = [['الخامة', p.material], ['الضمان', p.warranty], ['التصنيف', cat?.name]].filter(([, value]) => value)
  let qty = 1
  root.innerHTML = `<div class="detail">
    <div class="detail-media">${productThumb(p, { eager: true })}</div>
    <div class="stack">
      <a href="products.html?cat=${escapeHtml(p.category)}" class="kicker">${catName}</a>
      <h2>${escapeHtml(p.name)}</h2>
      <p class="price">${formatPrice(p.price)}</p>
      ${stockNote(p)}
      ${p.description ? `<p class="detail-desc">${escapeHtml(p.description)}</p>` : ''}
      <ul class="specs">
        ${specs.map(([label, value]) => `<li><span>${label}</span><strong>${escapeHtml(value)}</strong></li>`).join('')}
      </ul>
      <div class="buy-row">
        <div class="qty" role="group" aria-label="الكمية">
          <button type="button" data-step="1" aria-label="زيادة الكمية"${max <= 1 ? ' disabled' : ''}>+</button>
          <output data-qty aria-live="polite">1</output>
          <button type="button" data-step="-1" aria-label="تقليل الكمية" disabled>−</button>
        </div>
        <button type="button" class="btn btn-primary" data-buy${max ? '' : ' disabled'}>${ICONS.cart}${max ? 'أضف إلى السلة' : 'غير متوفر'}</button>
        ${wishButton(p, 'wish-inline')}
      </div>
      <a href="products.html" class="link-more">العودة إلى المنتجات ${ICONS.arrow}</a>
    </div>
  </div>`

  root.addEventListener('click', (e) => {
    const step = e.target.closest('[data-step]')
    if (step) {
      qty = Math.max(1, Math.min(qty + Number(step.dataset.step), Math.max(1, max)))
      $('[data-qty]').textContent = qty
      $('[data-step="-1"]').disabled = qty === 1
      $('[data-step="1"]').disabled = qty >= max
    }
    if (e.target.closest('[data-buy]')) {
      const added = addToCart(p.id, qty, max)
      toast(added ? `تمت إضافة ${added} × «${p.name}» إلى السلة` : `أضفت كل الكمية المتوفرة من «${p.name}»`, { type: added ? 'success' : 'error', link: { href: 'cart.html', label: 'عرض السلة' } })
    }
  })
  bindProductActions(root, products)

  const related = products.filter((x) => x.category === p.category && x.id !== p.id)
  const fallback = products.filter((x) => x.category !== p.category && x.badge)
  const relatedGrid = $('[data-related]')
  relatedGrid.innerHTML = `<div class="grid">${[...related, ...fallback].slice(0, 4).map((x) => productCard(x, categories)).join('')}</div>`
  bindProductActions(relatedGrid, products)
}, loadingBlock('جارٍ تحميل المنتج…'))
