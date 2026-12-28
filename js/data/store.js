// نقطة الوصول الوحيدة للبيانات: تختار المصدر، وتخزّن مؤقتًا، وتُعلم الواجهة عند التغيير
import { KEYS, write } from '../storage.js'
import { restSource } from './rest-source.js'
import { localSource } from './local-source.js'

const cache = new Map()
let sourcePromise = null
const simulate = new URLSearchParams(location.search).get('simulate')
let failNext = simulate === 'error'

async function detectSource() {
  if (location.protocol === 'file:') return localSource
  let response
  try {
    response = await fetch('api/health')
  } catch {
    throw new Error('تعذّر الاتصال بالخادم، تحقّق من تشغيله ثم أعد المحاولة')
  }
  const isServer = response.ok && response.headers.get('content-type')?.includes('json')
  return isServer ? restSource : localSource
}

export function getSource() {
  sourcePromise ??= detectSource().catch((error) => {
    sourcePromise = null
    throw error
  })
  return sourcePromise
}

async function fetchList(resource) {
  // ‎?simulate=slow|error|empty لعرض حالات التحميل والخطأ والفراغ
  if (simulate === 'slow') await new Promise((resolve) => setTimeout(resolve, 2000))
  if (failNext) {
    await new Promise((resolve) => setTimeout(resolve, 400))
    failNext = false
    throw new Error('خطأ تجريبي: تعذّر جلب البيانات. اضغط «إعادة المحاولة»')
  }
  if (simulate === 'empty' && resource !== 'categories') return []
  const list = await (await getSource()).list(resource)
  if (!Array.isArray(list)) throw new Error('وصلت بيانات غير صالحة من الخادم')
  return list
}

// لا يُعاد الطلب طالما البيانات محفوظة أو قيد الجلب
export function load(resource) {
  if (!cache.has(resource)) {
    cache.set(resource, fetchList(resource).catch((error) => {
      cache.delete(resource)
      throw error
    }))
  }
  return cache.get(resource)
}

export function refresh(resource) {
  cache.delete(resource)
  return load(resource)
}

function announce(resource) {
  write(KEYS.signal, { resource, at: Date.now() })
  window.dispatchEvent(new CustomEvent('lamsa:data', { detail: { resource } }))
}

function patchCache(resource, change) {
  if (cache.has(resource)) cache.set(resource, cache.get(resource).then(change))
}

const sameId = (a, b) => String(a) === String(b)

export async function create(resource, data) {
  const saved = await (await getSource()).create(resource, data)
  patchCache(resource, (list) => [...list.filter((x) => !sameId(x.id, saved.id)), saved])
  announce(resource)
  return saved
}

export async function update(resource, id, patch) {
  const saved = await (await getSource()).update(resource, id, patch)
  patchCache(resource, (list) => list.map((x) => (sameId(x.id, id) ? saved : x)))
  announce(resource)
  return saved
}

export async function destroy(resource, id) {
  await (await getSource()).remove(resource, id)
  patchCache(resource, (list) => list.filter((x) => !sameId(x.id, id)))
  announce(resource)
}

// تغييرات من تبويب آخر (طلب جديد من المتجر مثلًا)
window.addEventListener('storage', (e) => {
  if (e.key !== KEYS.signal || !e.newValue) return
  const { resource } = JSON.parse(e.newValue)
  cache.delete(resource)
  window.dispatchEvent(new CustomEvent('lamsa:data', { detail: { resource, remote: true } }))
})
