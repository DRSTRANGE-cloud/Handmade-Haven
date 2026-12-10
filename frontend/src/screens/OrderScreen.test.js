import React from 'react'
import { createStore } from 'redux'
import { Provider } from 'react-redux'
import { MemoryRouter } from 'react-router-dom'
import { render } from '@testing-library/react'
import OrderScreen from './OrderScreen'

jest.mock('../actions/orderActions', () => ({
  getOrderDetails: () => ({ type: 'ORDER_DETAILS_REQUEST_MOCK' }),
  payOrder: () => ({ type: 'ORDER_PAY_REQUEST_MOCK' }),
  deliverOrder: () => ({ type: 'ORDER_DELIVER_REQUEST_MOCK' }),
}))

const makeStore = (order) => {
  const initialState = {
    orderDetails: { order, loading: false, error: null },
    orderPay: {},
    orderDeliver: {},
    userLogin: { userInfo: { _id: 'buyer-1', isAdmin: false, isAdminSeller: false } },
  }
  return createStore((state = initialState) => state, initialState)
}

const renderOrder = (order) => {
  const store = makeStore(order)
  const history = { push: jest.fn() }
  const match = { params: { id: 'order-1' } }
  const result = render(
    <Provider store={store}>
      <MemoryRouter>
        <OrderScreen match={match} history={history} />
      </MemoryRouter>
    </Provider>
  )
  return { ...result, history }
}

const orderData = (user) => ({
  _id: 'order-1',
  user,
  orderItems: [],
  shippingAddress: {
    address: '1 Test Street',
    city: 'Test City',
    postalCode: '12345',
    country: 'Testland',
  },
  paymentMethod: 'COD',
  itemsPrice: 0,
  shippingPrice: 0,
  totalPrice: 0,
  isPaid: false,
  isDelivered: false,
})

describe('OrderScreen', () => {
  test('shows a safe fallback when the populated order user is null', () => {
    const { container } = renderOrder(orderData(null))

    expect(container.textContent).toContain('Customer details unavailable')
    expect(container.textContent).toContain('Email unavailable')
    expect(container.querySelector('a[href^="mailto:"]')).toBeNull()
  })

  test('continues to show populated customer details', () => {
    const { container } = renderOrder(orderData({
      _id: 'buyer-1',
      name: 'Test Buyer',
      email: 'buyer@example.test',
    }))

    expect(container.textContent).toContain('Test Buyer')
    expect(container.querySelector('a[href="mailto:buyer@example.test"]')).not.toBeNull()
  })

  test('shows an unavailable state if order details are absent', () => {
    const { container } = renderOrder(null)

    expect(container.textContent).toContain('Order details are unavailable.')
  })

  test('does not offer PayPal to a user when the order customer is missing', () => {
    const previousPayPal = window.paypal
    window.paypal = {}
    try {
      const order = { ...orderData(null), paymentMethod: 'PayPal' }
      const { container } = renderOrder(order)

      const paymentButton = Array.from(container.querySelectorAll('button'))
        .find((button) => button.textContent.includes('Pay with PayPal'))
      expect(paymentButton).toBeDefined()
      expect(paymentButton.disabled).toBe(true)
    } finally {
      if (previousPayPal === undefined) delete window.paypal
      else window.paypal = previousPayPal
    }
  })
})
