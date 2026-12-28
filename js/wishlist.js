import { KEYS, read, write } from './storage.js'

export function getWishlist() {
  const saved = read(KEYS.wishlist, [])
  return Array.isArray(saved) ? saved.filter(Number.isInteger) : []
}

export const isWished = (id) => getWishlist().includes(id)

export function toggleWishlist(id) {
  const list = getWishlist()
  const added = !list.includes(id)
  write(KEYS.wishlist, added ? [...list, id] : list.filter((x) => x !== id))
  return added
}

export function pruneWishlist(products) {
  const list = getWishlist()
  const next = list.filter((id) => products.some((p) => p.id === id))
  if (next.length !== list.length) write(KEYS.wishlist, next)
}
