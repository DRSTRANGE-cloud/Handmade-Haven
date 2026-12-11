import test from 'node:test'
import assert from 'node:assert/strict'
import {
  orderForProductsFilter,
  ordersForProductsFilter,
  sellerProductsFilter,
  toSellerOrderView,
} from './sellerOrderAccess.js'

const sellerId = 'seller-a'
const productA = 'product-a'
const productB = 'product-b'

test('seller product lookup uses canonical product ownership and optional product scope', () => {
  assert.deepEqual(sellerProductsFilter(sellerId), { user: sellerId })
  assert.deepEqual(sellerProductsFilter(sellerId, [productA]), {
    user: sellerId,
    _id: { $in: [productA] },
  })
})

test('seller order queries match only orders containing canonical seller products', () => {
  assert.deepEqual(ordersForProductsFilter([productA]), {
    'orderItems.product': { $in: [productA] },
  })
  assert.deepEqual(orderForProductsFilter('order-a', [productA]), {
    _id: 'order-a',
    'orderItems.product': { $in: [productA] },
  })
})

test('shared order view includes only seller products and necessary fulfillment fields', () => {
  const view = toSellerOrderView({
    _id: 'order-a',
    user: { name: 'Buyer', email: 'private@example.test' },
    orderItems: [
      { product: productA, sellerId, name: 'Seller A item', qty: 2, price: 12 },
      { product: productB, sellerId: 'seller-b', name: 'Seller B item', qty: 1, price: 99 },
    ],
    totalPrice: 130,
    itemsPrice: 123,
    shippingPrice: 7,
    shippingAddress: { address: 'Needed for fulfillment', city: 'Test' },
    sellerFulfillments: [{ sellerId, isDelivered: true, deliveredAt: '2026-01-01' }],
  }, [productA], sellerId)

  assert.equal(view.orderItems.length, 1)
  assert.equal(view.orderItems[0].name, 'Seller A item')
  assert.equal('sellerId' in view.orderItems[0], false)
  assert.equal(view.user.email, undefined)
  assert.equal(view.itemsPrice, 24)
  assert.equal(view.totalPrice, 24)
  assert.equal(view.isDelivered, true)
  assert.equal('shippingPrice' in view, false)
  assert.equal('paymentResult' in view, false)
  assert.equal('sellerFulfillments' in view, false)
})

test('partial seller delivery does not mark the overall order delivered', () => {
  const view = toSellerOrderView({
    _id: 'order-a',
    orderItems: [{ product: productA, qty: 1, price: 12 }],
    sellerFulfillments: [{ sellerId, isDelivered: true, deliveredAt: '2026-01-01' }],
    isDelivered: false,
  }, [productA], sellerId)

  assert.equal(view.isDelivered, true)
  assert.equal(view.deliveredAt, '2026-01-01')
})
