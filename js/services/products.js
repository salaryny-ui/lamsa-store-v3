import { load, create, update, destroy } from '../data/store.js'

export const listProducts = () => load('products')
export const listCategories = () => load('categories')
export const createProduct = (data) => create('products', { ...data, id: Date.now() })
export const updateProduct = (id, data) => update('products', id, data)
export const deleteProduct = (id) => destroy('products', id)
