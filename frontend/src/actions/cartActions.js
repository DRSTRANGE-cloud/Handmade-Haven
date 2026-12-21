import axios from 'axios'
import {
  CART_ADD_ITEM,
  CART_REMOVE_ITEM,
  CART_SAVE_SHIPPING_ADDRESS,
  CART_SAVE_PAYMENT_METHOD,
} from '../constants/cartConstants'

const writeStorage = (key, value) => {
  try {
    localStorage.setItem(key, JSON.stringify(value))
  } catch {
    // Ignore storage quota or private browsing errors without crashing cart state
  }
}

export const addToCart = (id, qty) => async (dispatch, getState) => {
  const { data } = await axios.get(`/api/products/${id}`)
  if (!data || !data._id) {
    throw new Error('Product details could not be loaded.')
  }

  const countInStock = Math.max(0, Number.parseInt(data.countInStock, 10) || 0)
  if (countInStock === 0) {
    throw new Error(`${data.name || 'This product'} is currently out of stock.`)
  }

  const normalizedQty = Math.min(
    Math.max(1, Number.parseInt(qty, 10) || 1),
    countInStock
  )
  const price = Number(data.price)

  dispatch({
    type: CART_ADD_ITEM,
    payload: {
      sellerId: data.user,
      product: data._id,
      name: data.name,
      image: data.image,
      price: Number.isFinite(price) && price >= 0 ? price : 0,
      countInStock,
      qty: normalizedQty,
    },
  })

  writeStorage('cartItems', getState().cart.cartItems)
}

export const removeFromCart = (id) => (dispatch, getState) => {
  dispatch({
    type: CART_REMOVE_ITEM,
    payload: id,
  })

  writeStorage('cartItems', getState().cart.cartItems)
}

export const saveShippingAddress = (data) => (dispatch) => {
  dispatch({
    type: CART_SAVE_SHIPPING_ADDRESS,
    payload: data,
  })

  writeStorage('shippingAddress', data)
}

export const savePaymentMethod = (data) => (dispatch) => {
  dispatch({
    type: CART_SAVE_PAYMENT_METHOD,
    payload: data,
  })

  writeStorage('paymentMethod', data)
}
