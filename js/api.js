import { load, refresh } from './data/store.js'

export async function getCatalog() {
  const [categories, products] = await Promise.all([load('categories'), load('products')])
  return { categories, products }
}

export async function getFreshCatalog() {
  const [categories, products] = await Promise.all([load('categories'), refresh('products')])
  return { categories, products }
}

export const findProduct = (products, id) => products.find((p) => p.id === Number(id))
export const findCategory = (categories, id) => categories.find((c) => c.id === id)
