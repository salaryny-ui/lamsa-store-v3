import { escapeHtml, toast } from '../ui.js'
import { bindForm, field, rules } from '../forms.js'
import { createProduct, updateProduct, listProducts, listCategories } from '../services/products.js'
import { openDialog } from './dialog.js'

const IMAGE_URL = /^(https?:\/\/\S+|images\/[\w\-./]+)$/i

// تصغير الصورة المرفوعة حتى لا تتضخم قاعدة البيانات
async function resizeImage(file, max = 700) {
  if (!file.type.startsWith('image/')) throw new Error('اختر ملف صورة')
  if (file.size > 8 * 1024 * 1024) throw new Error('حجم الصورة أكبر من 8MB')
  const bitmap = await createImageBitmap(file).catch(() => { throw new Error('تعذّرت قراءة الصورة') })
  const scale = Math.min(1, max / Math.max(bitmap.width, bitmap.height))
  const canvas = Object.assign(document.createElement('canvas'), { width: Math.round(bitmap.width * scale), height: Math.round(bitmap.height * scale) })
  const ctx = canvas.getContext('2d')
  ctx.fillStyle = '#fff'
  ctx.fillRect(0, 0, canvas.width, canvas.height)
  ctx.drawImage(bitmap, 0, 0, canvas.width, canvas.height)
  return canvas.toDataURL('image/jpeg', 0.8)
}

const number = (value) => (value.trim() === '' ? NaN : Number(value))

export async function openProductForm(id) {
  let categories, products
  try {
    ;[categories, products] = await Promise.all([listCategories(), listProducts()])
  } catch (error) {
    toast(error.message, { type: 'error' })
    return
  }
  const product = id ? products.find((p) => p.id === id) : null
  if (id && !product) {
    toast('المنتج غير موجود', { type: 'error' })
    return
  }
  const p = product ?? { name: '', category: '', price: '', quantity: '', available: true, image: '', badge: '', material: '', warranty: '', description: '' }
  const isUpload = p.image.startsWith('data:')
  let uploaded = isUpload ? p.image : ''

  const dialog = openDialog({
    title: product ? 'تعديل المنتج' : 'إضافة منتج جديد',
    body: `<form class="stack" data-product-form novalidate>
      ${field({ id: 'name', label: 'اسم المنتج', value: p.name })}
      <div class="form-row">
        <div class="field">
          <label for="category">التصنيف</label>
          <select id="category" name="category" class="input" aria-describedby="category-error">
            <option value="">اختر التصنيف</option>
            ${categories.map((c) => `<option value="${escapeHtml(c.id)}"${c.id === p.category ? ' selected' : ''}>${escapeHtml(c.name)}</option>`).join('')}
          </select>
          <span class="error" id="category-error"></span>
        </div>
        ${field({ id: 'price', label: 'السعر (₪)', type: 'number', dir: 'ltr', value: p.price })}
      </div>
      <div class="form-row">
        ${field({ id: 'quantity', label: 'الكمية', type: 'number', dir: 'ltr', value: p.quantity })}
        <div class="field">
          <label for="available">حالة التوفر</label>
          <select id="available" name="available" class="input">
            <option value="true"${p.available ? ' selected' : ''}>متاح للبيع</option>
            <option value="false"${p.available ? '' : ' selected'}>البيع موقوف</option>
          </select>
        </div>
      </div>
      <div class="image-field">
        <img data-preview src="${escapeHtml(p.image || 'images/logo.svg')}" alt="معاينة صورة المنتج" width="96" height="96">
        <div>
          ${field({ id: 'image', label: 'رابط الصورة', dir: 'ltr', placeholder: 'https://… أو images/products/p1.jpg', value: isUpload ? 'صورة مرفوعة' : p.image })}
          <label class="file-label" for="upload">أو ارفع صورة من جهازك</label>
          <input id="upload" type="file" accept="image/*" data-upload>
        </div>
      </div>
      <details class="extra"${p.description ? ' open' : ''}>
        <summary>تفاصيل إضافية (اختيارية)</summary>
        <div class="stack">
          <div class="form-row">
            ${field({ id: 'material', label: 'الخامة', value: p.material ?? '' })}
            ${field({ id: 'warranty', label: 'الضمان', value: p.warranty ?? '' })}
          </div>
          ${field({ id: 'badge', label: 'شارة مميزة (مثل: جديد)', value: p.badge ?? '' })}
          <div class="field">
            <label for="description">الوصف</label>
            <textarea id="description" name="description" class="input" maxlength="400">${escapeHtml(p.description)}</textarea>
          </div>
        </div>
      </details>
      <p class="form-error" role="alert" data-form-error hidden></p>
      <div class="modal-actions">
        <button type="submit" class="btn btn-primary">${product ? 'حفظ التعديلات' : 'إضافة المنتج'}</button>
        <button type="button" class="btn btn-outline" data-close>إلغاء</button>
      </div>
    </form>`,
  })

  const form = dialog.querySelector('form')
  form.elements.name.focus()
  const preview = dialog.querySelector('[data-preview]')
  const setPreview = (src) => {
    delete preview.dataset.fallback
    preview.src = src
  }

  form.elements.image.addEventListener('input', (e) => {
    uploaded = ''
    const value = e.target.value.trim()
    setPreview(IMAGE_URL.test(value) ? value : 'images/logo.svg')
  })
  dialog.querySelector('[data-upload]').addEventListener('change', async (e) => {
    const [file] = e.target.files
    if (!file) return
    try {
      uploaded = await resizeImage(file)
      form.elements.image.value = file.name
      form.elements.image.removeAttribute('aria-invalid')
      dialog.querySelector('#image-error').textContent = ''
      setPreview(uploaded)
    } catch (error) {
      e.target.value = ''
      toast(error.message, { type: 'error' })
    }
  })

  const taken = (name) => products.some((x) => x.id !== id && x.name.trim() === name.trim())

  bindForm(form, {
    name: (v) => (v.trim().length < 3 || v.trim().length > 80 ? 'اكتب اسمًا بين 3 و80 حرفًا' : taken(v) ? 'يوجد منتج آخر بهذا الاسم' : ''),
    category: rules.required('اختر التصنيف'),
    price: (v) => (number(v) > 0 && number(v) <= 100000 ? '' : 'اكتب سعرًا أكبر من صفر'),
    quantity: (v) => (Number.isInteger(number(v)) && number(v) >= 0 && number(v) <= 9999 ? '' : 'اكتب عددًا صحيحًا من 0 إلى 9999'),
    image: (v) => (uploaded || IMAGE_URL.test(v.trim()) ? '' : 'أضف رابط صورة صحيحًا أو ارفع صورة'),
  }, async (data) => {
    const values = {
      name: data.name.trim(),
      category: data.category,
      price: Math.round(Number(data.price) * 100) / 100,
      quantity: Number(data.quantity),
      available: data.available === 'true',
      image: uploaded || data.image.trim(),
      badge: data.badge.trim(),
      material: data.material.trim(),
      warranty: data.warranty.trim(),
      description: data.description.trim(),
    }
    try {
      if (product) await updateProduct(product.id, values)
      else await createProduct(values)
    } catch (error) {
      toast(product ? 'فشل حفظ التعديلات' : 'فشلت إضافة المنتج', { type: 'error' })
      throw error
    }
    dialog.close()
    toast(product ? `تم تعديل «${values.name}» بنجاح` : `تمت إضافة «${values.name}» بنجاح`)
  })
}
