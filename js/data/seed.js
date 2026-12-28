// يحوّل بيانات البذرة إلى بيانات بتواريخ فعلية (يُستخدم في المتصفح وفي server.js)
function toDate({ daysAgo, time }, now) {
  const [hours, minutes] = time.split(':').map(Number)
  const date = new Date(now)
  date.setDate(date.getDate() - daysAgo)
  date.setHours(hours, minutes, 0, 0)
  return date > now ? new Date(now.getTime() - minutes * 60_000) : date
}

export function hydrate(seed, now = new Date()) {
  return {
    categories: structuredClone(seed.categories),
    products: structuredClone(seed.products),
    orders: seed.orders.map(({ daysAgo, time, ...order }) => ({ ...order, date: toDate({ daysAgo, time }, now).toISOString() })),
  }
}
