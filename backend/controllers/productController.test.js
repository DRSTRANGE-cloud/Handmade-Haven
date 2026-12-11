import test from 'node:test'
import assert from 'node:assert/strict'
import mongoose from 'mongoose'
import Product from '../models/productModel.js'
import { getRelatedProducts } from './productController.js'

const runHandler = async (handler, req) => new Promise((resolve) => {
  let status = 200
  const res = {
    status(code) { status = code; return this },
    json(body) { resolve({ status, body }) },
  }
  handler(req, res, (error) => resolve({ status, error }))
})

const id = new mongoose.Types.ObjectId()
const sourceProduct = { _id: id, category: 'Home Decor' }

test('related products are category-matched, available, bounded and exclude current product', async (t) => {
  const recommendations = [{ _id: new mongoose.Types.ObjectId(), name: 'Related item' }]
  t.mock.method(Product, 'findById', (productId) => {
    assert.equal(productId, id.toString())
    return { select: async () => sourceProduct }
  })
  t.mock.method(Product, 'find', (filter) => {
    assert.deepEqual(filter, {
      _id: { $ne: id },
      category: 'Home Decor',
      countInStock: { $gt: 0 },
    })
    return {
      sort(sortBy) {
        assert.deepEqual(sortBy, { rating: -1, createdAt: -1 })
        return this
      },
      limit(count) {
        assert.equal(count, 4)
        return Promise.resolve(recommendations)
      },
    }
  })

  const result = await runHandler(getRelatedProducts, { params: { id: id.toString() } })
  assert.equal(result.status, 200)
  assert.deepEqual(result.body, recommendations)
})

test('missing related product returns 404 without querying recommendations', async (t) => {
  t.mock.method(Product, 'findById', () => ({ select: async () => null }))
  t.mock.method(Product, 'find', () => assert.fail('recommendation query should not run'))

  const result = await runHandler(getRelatedProducts, { params: { id: id.toString() } })
  assert.equal(result.status, 404)
  assert.match(result.error.message, /Product not found/)
})

test('invalid product identifier is rejected before database queries', async (t) => {
  t.mock.method(Product, 'findById', () => assert.fail('product lookup should not run'))

  const result = await runHandler(getRelatedProducts, { params: { id: 'invalid' } })
  assert.equal(result.status, 404)
  assert.match(result.error.message, /Product not found/)
})
