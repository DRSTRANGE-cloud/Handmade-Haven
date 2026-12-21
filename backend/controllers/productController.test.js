import test from 'node:test'
import assert from 'node:assert/strict'
import mongoose from 'mongoose'
import Product from '../models/productModel.js'
import {
  getProducts,
  getSellerProducts,
  getProductById,
  getRelatedProducts,
} from './productController.js'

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

test('getProducts escapes regex special chars, searches multiple fields, and clamps invalid pageNumber', async (t) => {
  const matched = [{ _id: id, name: 'Blue & Gold Cup' }]
  let capturedFilter = null
  let capturedSkip = null
  let capturedLimit = null

  t.mock.method(Product, 'countDocuments', async (filter) => {
    capturedFilter = filter
    return 1
  })
  t.mock.method(Product, 'find', (filter) => {
    assert.deepEqual(filter, capturedFilter)
    return {
      sort() { return this },
      limit(n) { capturedLimit = n; return this },
      skip(n) { capturedSkip = n; return Promise.resolve(matched) },
    }
  })

  const result = await runHandler(getProducts, {
    query: { keyword: '  cup (blue)+?  ', pageNumber: '-3' },
  })
  assert.equal(result.status, 200)
  assert.equal(result.body.page, 1)
  assert.equal(result.body.pages, 1)
  assert.equal(capturedSkip, 0)
  assert.equal(capturedLimit, 8)
  assert.deepEqual(result.body.products, matched)
  assert.equal(capturedFilter.$or.length, 4)
  const expectedPattern = { $regex: 'cup \\(blue\\)\\+\\?', $options: 'i' }
  assert.deepEqual(capturedFilter.$or, [
    { name: expectedPattern },
    { brand: expectedPattern },
    { category: expectedPattern },
    { description: expectedPattern },
  ])
})

test('getSellerProducts scopes both count and find to seller even with keyword', async (t) => {
  const sellerId = new mongoose.Types.ObjectId()
  let countFilter = null
  let findFilter = null

  t.mock.method(Product, 'countDocuments', async (filter) => {
    countFilter = filter
    return 0
  })
  t.mock.method(Product, 'find', (filter) => {
    findFilter = filter
    return {
      sort() { return this },
      limit() { return this },
      skip() { return Promise.resolve([]) },
    }
  })

  const result = await runHandler(getSellerProducts, {
    query: { keyword: 'lamp', pageNumber: '1' },
    user: { _id: sellerId, isAdmin: false },
  })
  assert.equal(result.status, 200)
  assert.deepEqual(countFilter, findFilter)
  assert.equal(findFilter.user, sellerId)
  assert.equal(findFilter.$or.length, 4)
})

test('getProductById rejects malformed ids with 404 before querying db', async (t) => {
  t.mock.method(Product, 'findById', () => assert.fail('db query should not run'))

  const result = await runHandler(getProductById, { params: { id: 'not-an-id' } })
  assert.equal(result.status, 404)
  assert.match(result.error.message, /Product not found/)
})
