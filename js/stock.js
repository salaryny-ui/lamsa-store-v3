import { LOW_STOCK } from './config.js'

export function stockStatus(product) {
  if (!product.available) return 'off'
  if (product.quantity <= 0) return 'out'
  return product.quantity < LOW_STOCK ? 'low' : 'in'
}

export const isPurchasable = (product) => product.available && product.quantity > 0
export const maxPurchasable = (product) => (isPurchasable(product) ? Math.min(product.quantity, 99) : 0)
