// دوال حسابية خالصة (بدون DOM)
import { stockStatus } from '../stock.js'

export const PERIODS = Object.freeze({
  7: { label: 'آخر 7 أيام', days: 7 },
  30: { label: 'آخر 30 يومًا', days: 30 },
  '6m': { label: 'آخر 6 أشهر', months: 6 },
  all: { label: 'كل الوقت' },
})

export const isSale = (order) => order.status !== 'cancelled'

const startOfDay = (date) => new Date(date.getFullYear(), date.getMonth(), date.getDate())
const startOfMonth = (date, back = 0) => new Date(date.getFullYear(), date.getMonth() - back, 1)

export function periodStart(period, orders, now = new Date()) {
  const { days, months } = PERIODS[period]
  if (days) return new Date(now.getFullYear(), now.getMonth(), now.getDate() - days + 1)
  if (months) return startOfMonth(now, months - 1)
  const first = orders.reduce((min, o) => Math.min(min, new Date(o.date).getTime()), now.getTime())
  return startOfMonth(new Date(first))
}

export function ordersIn(orders, period, now = new Date()) {
  const from = periodStart(period, orders, now)
  return orders.filter((o) => new Date(o.date) >= from)
}

export function summarize(products, orders) {
  const sales = orders.filter(isSale)
  const total = sales.reduce((sum, o) => sum + o.totals.total, 0)
  return {
    products: products.length,
    orders: orders.length,
    sales: total,
    average: sales.length ? Math.round(total / sales.length) : 0,
    byStatus: orders.reduce((acc, o) => ({ ...acc, [o.status]: (acc[o.status] ?? 0) + 1 }), {}),
    alerts: products
      .filter((p) => ['low', 'out'].includes(stockStatus(p)))
      .sort((a, b) => a.quantity - b.quantity),
  }
}

// تجميع المبيعات حسب الأيام أو الأشهر
export function salesSeries(orders, period, now = new Date()) {
  const monthly = !PERIODS[period].days
  const keyOf = (date) => (monthly ? startOfMonth(date) : startOfDay(date)).getTime()
  const buckets = []
  for (let date = periodStart(period, orders, now); date <= now; date = new Date(date.getFullYear(), date.getMonth() + (monthly ? 1 : 0), date.getDate() + (monthly ? 0 : 1))) {
    buckets.push(date)
  }
  const totals = orders.filter(isSale).reduce((map, o) => {
    const key = keyOf(new Date(o.date))
    const current = map.get(key) ?? { value: 0, count: 0 }
    return map.set(key, { value: current.value + o.totals.total, count: current.count + 1 })
  }, new Map())
  const format = (date, options) => date.toLocaleDateString('ar-EG-u-nu-latn', options)
  return buckets.map((date) => ({
    label: format(date, monthly ? { month: 'short' } : { day: 'numeric', month: 'numeric' }),
    title: format(date, monthly ? { month: 'long', year: 'numeric' } : { weekday: 'long', day: 'numeric', month: 'long' }),
    ...(totals.get(keyOf(date)) ?? { value: 0, count: 0 }),
  }))
}
