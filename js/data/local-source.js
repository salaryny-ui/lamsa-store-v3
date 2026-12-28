// بديل محلي يدعم CRUD عند نشر الموقع كملفات ثابتة (بدون خادم)
import offlineSeed from '../../data/db.json' with { type: 'json' }
import { KEYS, read, write, remove } from '../storage.js'
import { hydrate } from './seed.js'

let seeding = null

const isValid = (db) => ['categories', 'products', 'orders'].every((key) => Array.isArray(db?.[key]))

async function fetchSeed() {
  if (location.protocol === 'file:') return offlineSeed
  const response = await fetch('data/db.json')
  if (!response.ok) throw new Error(`تعذّر تحميل البيانات التجريبية (رمز ${response.status})`)
  return response.json()
}

// طلبات الأسبوع السابق كانت محفوظة في المتصفح، ننقلها حتى تظهر في لوحة التحكم
const legacyOrders = () => {
  const orders = read(KEYS.orders, [])
  return Array.isArray(orders) ? orders.map((o) => ({ ...o, status: 'pending', stockApplied: false })) : []
}

async function createDb() {
  const db = hydrate(await fetchSeed())
  db.orders.push(...legacyOrders())
  save(db)
  return db
}

function save(db) {
  try {
    write(KEYS.db, db)
  } catch {
    throw new Error('مساحة التخزين في المتصفح ممتلئة، استخدم صورة أصغر أو أعد ضبط البيانات')
  }
}

async function open() {
  const db = read(KEYS.db, null)
  if (isValid(db)) return db
  seeding ??= createDb().finally(() => { seeding = null })
  return seeding
}

function indexOf(list, id) {
  const index = list.findIndex((x) => String(x.id) === String(id))
  if (index === -1) throw new Error('العنصر غير موجود، ربما حُذف من نافذة أخرى')
  return index
}

export const localSource = {
  mode: 'local',
  async list(resource) {
    return (await open())[resource]
  },
  async create(resource, data) {
    const db = await open()
    db[resource].push(data)
    save(db)
    return data
  },
  async update(resource, id, patch) {
    const db = await open()
    const index = indexOf(db[resource], id)
    db[resource][index] = { ...db[resource][index], ...patch }
    save(db)
    return db[resource][index]
  },
  async remove(resource, id) {
    const db = await open()
    db[resource].splice(indexOf(db[resource], id), 1)
    save(db)
  },
  reset() {
    remove(KEYS.db)
    remove(KEYS.orders)
  },
}
