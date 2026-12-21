import test from 'node:test'
import assert from 'node:assert/strict'
import mongoose from 'mongoose'
import Order from '../models/orderModel.js'
import Product from '../models/productModel.js'
import {
  addOrderItems,
  getMyOrders,
  getOrderById,
  getOrders,
  switchOrderPaymentMethod,
  updateOrderToDelivered,
  updateOrderToPaid,
} from './orderController.js'

const sellerA = new mongoose.Types.ObjectId()
const sellerB = new mongoose.Types.ObjectId()
const buyer = new mongoose.Types.ObjectId()
const productA = new mongoose.Types.ObjectId()
const productB = new mongoose.Types.ObjectId()
const orderId = new mongoose.Types.ObjectId()

const sharedOrder = {
  _id: orderId,
  user: { _id: buyer, name: 'Synthetic buyer', email: 'buyer@example.test' },
  orderItems: [
    { product: productA, sellerId: sellerA, name: 'Seller A item', qty: 2, price: 10 },
    { product: productB, sellerId: sellerB, name: 'Seller B private item', qty: 1, price: 90 },
  ],
  paymentMethod: 'COD',
  shippingAddress: { address: 'Test address', city: 'Test' },
  itemsPrice: 110,
  shippingPrice: 5,
  totalPrice: 115,
  paymentResult: { email_address: 'payer@example.test' },
  isPaid: true,
  isDelivered: false,
  sellerFulfillments: [],
  createdAt: new Date('2026-01-01'),
  toObject() { return { ...this, toObject: undefined } },
}

const responseFor = () => {
  let statusCode = 200
  let body
  let error
  const res = {
    status(code) { statusCode = code; return this },
    json(value) { body = value; return this },
  }
  const next = (value) => { error = value }
  return {
    res,
    next,
    result: () => ({ status: statusCode, body, error }),
  }
}

const productQuery = (products) => ({ select: async () => products })
const orderQuery = (orders) => ({
  sort() { return this },
  populate() { return Promise.resolve(orders) },
})

test('admin order list retains every order with customer details', async (t) => {
  const adminOrders = [sharedOrder, { ...sharedOrder, _id: new mongoose.Types.ObjectId() }]
  t.mock.method(Order, 'find', () => orderQuery(adminOrders))
  const { res, next, result } = responseFor()

  await getOrders({ user: { _id: buyer, isAdmin: true, isAdminSeller: true } }, res, next)

  assert.equal(result().status, 200)
  assert.equal(result().body.length, 2)
  assert.equal(result().body[0].orderItems.length, 2)
})

test('admin detail query can inspect all line items and buyer contact data', async (t) => {
  t.mock.method(Order, 'findById', (id) => {
    assert.equal(id, orderId.toString())
    return { populate: async () => sharedOrder }
  })
  const { res, next, result } = responseFor()

  await getOrderById({
    params: { id: orderId.toString() },
    user: { _id: new mongoose.Types.ObjectId(), isAdmin: true, isAdminSeller: true },
  }, res, next)

  assert.equal(result().status, 200)
  assert.equal(result().body.orderItems.length, 2)
  assert.equal(result().body.user.email, 'buyer@example.test')
})

test('seller list is database-filtered and returns only their line items and subtotal', async (t) => {
  t.mock.method(Product, 'find', (filter) => {
    assert.deepEqual(filter, { user: sellerA })
    return productQuery([{ _id: productA, user: sellerA }])
  })
  t.mock.method(Order, 'find', (filter) => {
    assert.deepEqual(filter, { 'orderItems.product': { $in: [productA] } })
    return orderQuery([sharedOrder])
  })
  const { res, next, result } = responseFor()

  await getOrders({ user: { _id: sellerA, isAdmin: false, isAdminSeller: true } }, res, next)

  const [order] = result().body
  assert.equal(order.orderItems.length, 1)
  assert.equal(order.orderItems[0].name, 'Seller A item')
  assert.equal(order.itemsPrice, 20)
  assert.equal(order.totalPrice, 20)
  assert.equal(order.user.email, undefined)
  assert.equal('shippingPrice' in order, false)
})

test('seller detail query cannot return an exclusive order owned by another seller', async (t) => {
  t.mock.method(Product, 'find', () => productQuery([{ _id: productA, user: sellerA }]))
  t.mock.method(Order, 'findOne', (filter) => {
    assert.deepEqual(filter, {
      _id: orderId.toString(),
      'orderItems.product': { $in: [productA] },
    })
    return { populate: async () => null }
  })
  const { res, next, result } = responseFor()

  await getOrderById({
    params: { id: orderId.toString() },
    user: { _id: sellerA, isAdmin: false, isAdminSeller: true },
  }, res, next)

  assert.equal(result().status, 404)
  assert.equal(result().body, undefined)
  assert.match(result().error.message, /Order not found/)
})

test('seller detail returns only its own products from a shared order', async (t) => {
  t.mock.method(Product, 'find', () => productQuery([{ _id: productA, user: sellerA }]))
  t.mock.method(Order, 'findOne', () => ({ populate: async () => sharedOrder }))
  const { res, next, result } = responseFor()

  await getOrderById({
    params: { id: orderId.toString() },
    user: { _id: sellerA, isAdmin: false, isAdminSeller: true },
  }, res, next)

  const view = result().body
  assert.equal(result().status, 200)
  assert.deepEqual(view.orderItems.map((item) => item.name), ['Seller A item'])
  assert.equal(view.totalPrice, 20)
  assert.equal(view.user.email, undefined)
  assert.equal(view.paymentResult, undefined)
})

test('buyer detail query is constrained by both order and buyer identity', async (t) => {
  t.mock.method(Order, 'findOne', (filter) => {
    assert.deepEqual(filter, { _id: orderId.toString(), user: buyer })
    return { populate: async () => null }
  })
  const { res, next, result } = responseFor()

  await getOrderById({
    params: { id: orderId.toString() },
    user: { _id: buyer, isAdmin: false, isAdminSeller: false },
  }, res, next)

  assert.equal(result().status, 404)
  assert.match(result().error.message, /Order not found/)
})

test('buyer order history query includes only the authenticated buyer id', async (t) => {
  t.mock.method(Order, 'find', (filter) => {
    assert.deepEqual(filter, { user: buyer })
    return { sort: async () => [sharedOrder] }
  })
  const { res, next, result } = responseFor()

  await getMyOrders({ user: { _id: buyer } }, res, next)

  assert.equal(result().status, 200)
  assert.deepEqual(result().body, [sharedOrder])
})

test('seller delivery updates only that seller until every seller fulfills a shared COD order', async (t) => {
  const makeOrder = () => ({
    ...sharedOrder,
    isPaid: false,
    isDelivered: false,
    orderItems: sharedOrder.orderItems.map((item) => ({ ...item })),
    sellerFulfillments: [{ sellerId: sellerA, isDelivered: true, deliveredAt: new Date('2026-01-01') }],
    async save() { return this },
  })
  const order = makeOrder()
  t.mock.method(Product, 'find', (filter) => {
    const values = filter.user ? [{ _id: productB, user: sellerB }] : [
      { _id: productA, user: sellerA },
      { _id: productB, user: sellerB },
    ]
    return productQuery(values)
  })
  t.mock.method(Order, 'findOne', (filter) => {
    assert.equal(String(filter._id), orderId.toString())
    assert.deepEqual(filter['orderItems.product'].$in, [productB])
    return Promise.resolve(order)
  })
  const { res, next, result } = responseFor()

  await updateOrderToDelivered({
    params: { id: orderId.toString() },
    method: 'PUT',
    user: { _id: sellerB, isAdmin: false, isAdminSeller: true },
  }, res, next)

  assert.equal(order.sellerFulfillments.find((entry) => String(entry.sellerId) === String(sellerB)).isDelivered, true)
  assert.equal(order.isDelivered, true)
  assert.equal(order.isPaid, true)
  assert.deepEqual(result().body.orderItems.map((item) => item.name), ['Seller B private item'])
  assert.equal(result().body.totalPrice, 90)
})

test('invalid order identifiers are rejected before a database lookup', async (t) => {
  t.mock.method(Order, 'findOne', () => assert.fail('query should not run'))
  const { res, next, result } = responseFor()

  await getOrderById({
    params: { id: 'not-an-object-id' },
    user: { _id: buyer, isAdmin: false, isAdminSeller: false },
  }, res, next)

  assert.equal(result().status, 404)
  assert.match(result().error.message, /Order not found/)
})

test('non-owning seller delivery returns 404 and emits ownership AUTHZ_DENIED', async (t) => {
  const originalEnv = {
    SENTINEL_ENABLED: process.env.SENTINEL_ENABLED,
    SENTINEL_API_URL: process.env.SENTINEL_API_URL,
    SENTINEL_APP_ID: process.env.SENTINEL_APP_ID,
    SENTINEL_API_KEY: process.env.SENTINEL_API_KEY,
    SENTINEL_ID_SECRET: process.env.SENTINEL_ID_SECRET,
  }
  process.env.SENTINEL_ENABLED = 'true'
  process.env.SENTINEL_API_URL = 'https://sentinel.example'
  process.env.SENTINEL_APP_ID = 'app-test'
  process.env.SENTINEL_API_KEY = 'key-test'
  process.env.SENTINEL_ID_SECRET = 'secret-test'

  const emitted = []
  const originalFetch = globalThis.fetch
  globalThis.fetch = async (_url, options) => {
    emitted.push(JSON.parse(options.body))
    return { status: 201 }
  }

  t.mock.method(Product, 'find', () => productQuery([{ _id: productB, user: sellerB }]))
  t.mock.method(Order, 'findOne', () => Promise.resolve(null))
  const { res, next, result } = responseFor()

  try {
    await updateOrderToDelivered({
      params: { id: orderId.toString() },
      method: 'PUT',
      baseUrl: '/api/orders',
      route: { path: '/:id/deliver' },
      ip: '203.0.113.71',
      get: () => 'test-agent',
      user: { _id: sellerB, isAdmin: false, isAdminSeller: true },
    }, res, next)
    await new Promise((resolve) => setTimeout(resolve, 10))
    assert.equal(result().status, 404)
    assert.equal(emitted.length, 1)
    assert.equal(emitted[0].event_type, 'AUTHZ_DENIED')
    assert.deepEqual(emitted[0].metadata, {
      guard: 'ownership',
      route: '/api/orders/:id/deliver',
      method: 'PUT',
      order_id: orderId.toString(),
    })
  } finally {
    globalThis.fetch = originalFetch
    for (const [k, v] of Object.entries(originalEnv)) {
      if (v === undefined) delete process.env[k]
      else process.env[k] = v
    }
  }
})

test('addOrderItems rejects unsupported payment methods before querying products', async (t) => {
  t.mock.method(Product, 'findById', () => assert.fail('product query should not run'))
  const { res, next, result } = responseFor()

  await addOrderItems({
    user: { _id: buyer },
    body: {
      paymentMethod: 'Crypto',
      orderItems: [{ product: productA.toString(), qty: 1 }],
      shippingAddress: { address: '1 Main', city: 'Pune', postalCode: '411001', country: 'India' },
    },
  }, res, next)

  assert.equal(result().status, 400)
  assert.match(result().error.message, /Invalid payment method/)
})

test('addOrderItems computes authoritative totals server-side and saves only after validating all stock', async (t) => {
  let savedCount = 0
  const prod = {
    _id: productA,
    name: 'Clay Lamp',
    image: '/uploads/lamp.jpg',
    price: 50,
    countInStock: 5,
    async save() { savedCount += 1; return this },
  }
  t.mock.method(Product, 'findById', async () => prod)
  t.mock.method(Order, 'findOne', () => ({ sort: async () => null }))
  let savedOrder = null
  t.mock.method(Order.prototype, 'save', async function () {
    savedOrder = this
    return this
  })
  const { res, next, result } = responseFor()

  await addOrderItems({
    user: { _id: buyer },
    body: {
      paymentMethod: 'PayPal',
      orderItems: [{ product: productA.toString(), qty: 2, price: 1, name: 'Tampered' }],
      shippingAddress: { address: '1 Main', city: 'Pune', postalCode: '411001', country: 'India' },
      itemsPrice: 2,
      shippingPrice: 0,
      totalPrice: 2,
    },
  }, res, next)

  assert.equal(result().status, 201)
  assert.equal(savedCount, 1)
  assert.equal(prod.countInStock, 3)
  assert.equal(savedOrder.orderItems[0].price, 50)
  assert.equal(savedOrder.shippingPrice, 100)
  assert.equal(savedOrder.totalPrice, 200)
})

test('updateOrderToPaid rejects duplicate payment, COD orders, and incomplete PayPal captures', async (t) => {
  const cases = [
    { order: { _id: orderId, isPaid: true, paymentMethod: 'PayPal' }, body: { id: 'PAY-1', status: 'COMPLETED' }, match: /already paid/i },
    { order: { _id: orderId, isPaid: false, paymentMethod: 'COD' }, body: { id: 'PAY-1', status: 'COMPLETED' }, match: /Cash on Delivery/i },
    { order: { _id: orderId, isPaid: false, paymentMethod: 'PayPal' }, body: { id: 'PAY-1', status: 'FAILED' }, match: /not completed/i },
  ]
  for (const testCase of cases) {
    t.mock.method(Order, 'findOne', async () => ({
      ...testCase.order,
      save: async () => assert.fail('order should not be saved'),
    }))
    const { res, next, result } = responseFor()
    await updateOrderToPaid({
      params: { id: orderId.toString() },
      user: { _id: buyer, isAdmin: false },
      body: testCase.body,
    }, res, next)
    assert.equal(result().status, 400)
    assert.match(result().error.message, testCase.match)
  }
})

test('switchOrderPaymentMethod converts unpaid PayPal order to COD without marking it paid', async (t) => {
  const order = {
    _id: orderId,
    user: { _id: buyer, name: 'Buyer', email: 'buyer@example.test' },
    orderItems: [{ product: productA, name: 'Clay Lamp', qty: 2, price: 60 }],
    shippingAddress: { address: '1 Main', city: 'Pune', postalCode: '411001', country: 'India' },
    paymentMethod: 'PayPal',
    isPaid: false,
    isDelivered: false,
    shippingPrice: 0,
    totalPrice: 120,
    async save() { return this },
  }
  t.mock.method(Order, 'findOne', () => ({ populate: async () => order }))
  const { res, next, result } = responseFor()

  await switchOrderPaymentMethod({
    params: { id: orderId.toString() },
    user: { _id: buyer, isAdmin: false },
    body: { paymentMethod: 'COD' },
  }, res, next)

  assert.equal(result().status, 200)
  assert.equal(order.paymentMethod, 'COD')
  assert.equal(order.isPaid, false)
  assert.equal(order.totalPrice, 120)
  assert.equal(order.paymentResult.status, 'COD_PENDING')
})

test('switchOrderPaymentMethod rejects already-paid orders', async (t) => {
  t.mock.method(Order, 'findOne', () => ({
    populate: async () => ({
      _id: orderId,
      isPaid: true,
      isDelivered: false,
      paymentMethod: 'PayPal',
    }),
  }))
  const { res, next, result } = responseFor()

  await switchOrderPaymentMethod({
    params: { id: orderId.toString() },
    user: { _id: buyer, isAdmin: false },
    body: { paymentMethod: 'COD' },
  }, res, next)

  assert.equal(result().status, 400)
  assert.match(result().error.message, /already paid/i)
})

