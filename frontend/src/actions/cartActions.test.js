import axios from 'axios'
import { createStore, combineReducers, applyMiddleware } from 'redux'
import thunk from 'redux-thunk'
import { cartReducer } from '../reducers/cartReducers'
import { addToCart, removeFromCart } from './cartActions'

jest.mock('axios')

const makeStore = () => createStore(
  combineReducers({ cart: cartReducer }),
  applyMiddleware(thunk)
)

beforeEach(() => {
  localStorage.clear()
  jest.clearAllMocks()
})

test('addToCart persists normalized item to localStorage and clamps qty to stock', async () => {
  axios.get.mockResolvedValue({
    data: {
      _id: 'prod-1',
      user: 'seller-1',
      name: 'Brass Diya',
      image: '/uploads/diya.jpg',
      price: '350',
      countInStock: 2,
    },
  })

  const store = makeStore()
  await store.dispatch(addToCart('prod-1', 5))

  const saved = JSON.parse(localStorage.getItem('cartItems'))
  expect(saved).toEqual([
    {
      sellerId: 'seller-1',
      product: 'prod-1',
      name: 'Brass Diya',
      image: '/uploads/diya.jpg',
      price: 350,
      countInStock: 2,
      qty: 2,
    },
  ])
})

test('addToCart rejects out-of-stock products without overwriting persisted cart', async () => {
  localStorage.setItem('cartItems', JSON.stringify([{ product: 'existing', qty: 1 }]))
  axios.get.mockResolvedValue({
    data: {
      _id: 'prod-oos',
      name: 'Sold Out Vase',
      countInStock: 0,
      price: 500,
    },
  })

  const store = makeStore()
  await expect(store.dispatch(addToCart('prod-oos', 1))).rejects.toThrow(/out of stock/i)
  expect(JSON.parse(localStorage.getItem('cartItems'))).toEqual([{ product: 'existing', qty: 1 }])
})

test('removeFromCart removes item from both Redux and localStorage', async () => {
  axios.get.mockResolvedValue({
    data: { _id: 'prod-1', user: 's1', name: 'Lamp', image: '/a.jpg', price: 100, countInStock: 3 },
  })
  const store = makeStore()
  await store.dispatch(addToCart('prod-1', 1))
  store.dispatch(removeFromCart('prod-1'))

  expect(store.getState().cart.cartItems).toEqual([])
  expect(JSON.parse(localStorage.getItem('cartItems'))).toEqual([])
})
