import { load, refresh, create, update } from '../data/store.js'

export const listOrders = () => load('orders')

// direction = -1 للخصم من المخزون، +1 للإرجاع
async function adjustStock(items, direction) {
  const products = await refresh('products')
  for (const item of items) {
    const product = products.find((p) => p.id === item.id)
    if (!product) continue
    await update('products', product.id, { quantity: Math.max(0, product.quantity + direction * item.qty) })
  }
}

async function assertStock(items) {
  const products = await refresh('products')
  const short = items.find((item) => {
    const product = products.find((p) => p.id === item.id)
    return !product || !product.available || product.quantity < item.qty
  })
  if (!short) return
  const left = products.find((p) => p.id === short.id)
  throw new Error(`الكمية المتوفرة من «${short.name}» هي ${left?.available ? left.quantity : 0} فقط`)
}

export async function placeOrder(order) {
  await assertStock(order.items)
  await adjustStock(order.items, -1)
  try {
    return await create('orders', { ...order, status: 'pending', stockApplied: true })
  } catch (error) {
    await adjustStock(order.items, 1)
    throw error
  }
}

export async function changeOrderStatus(id, status) {
  const order = (await refresh('orders')).find((o) => o.id === id)
  if (!order) throw new Error('الطلب غير موجود')
  if (order.status === status) return order

  let { stockApplied } = order
  if (status === 'cancelled' && stockApplied) {
    await adjustStock(order.items, 1)
    stockApplied = false
  } else if (order.status === 'cancelled' && !stockApplied) {
    await assertStock(order.items)
    await adjustStock(order.items, -1)
    stockApplied = true
  }
  return update('orders', id, { status, stockApplied })
}
