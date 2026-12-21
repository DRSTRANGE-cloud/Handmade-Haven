import { createStore, combineReducers, applyMiddleware } from 'redux'
import thunk from 'redux-thunk'
import { composeWithDevTools } from 'redux-devtools-extension'
import {
  productListReducer,
  productDetailsReducer,
  productDeleteReducer,
  productCreateReducer,
  productUpdateReducer,
  productReviewCreateReducer,
  productTopRatedReducer,
} from './reducers/productReducers'
import { cartReducer } from './reducers/cartReducers'
import {
  userLoginReducer,
  userRegisterReducer,
  userDetailsReducer,
  userUpdateProfileReducer,
  userListReducer,
  userDeleteReducer,
  userUpdateReducer,
} from './reducers/userReducers'
import {
  orderCreateReducer,
  orderDetailsReducer,
  orderPayReducer,
  orderDeliverReducer,
  orderListMyReducer,
  orderListReducer,
} from './reducers/orderReducers'

const reducer = combineReducers({
  productList: productListReducer,
  productDetails: productDetailsReducer,
  productDelete: productDeleteReducer,
  productCreate: productCreateReducer,
  productUpdate: productUpdateReducer,
  productReviewCreate: productReviewCreateReducer,
  productTopRated: productTopRatedReducer,
  cart: cartReducer,
  userLogin: userLoginReducer,
  userRegister: userRegisterReducer,
  userDetails: userDetailsReducer,
  userUpdateProfile: userUpdateProfileReducer,
  userList: userListReducer,
  userDelete: userDeleteReducer,
  userUpdate: userUpdateReducer,
  orderCreate: orderCreateReducer,
  orderDetails: orderDetailsReducer,
  orderPay: orderPayReducer,
  orderDeliver: orderDeliverReducer,
  orderListMy: orderListMyReducer,
  orderList: orderListReducer,
})

const readStorage = (key, fallback) => {
  try {
    const raw = localStorage.getItem(key)
    return raw ? JSON.parse(raw) : fallback
  } catch {
    return fallback
  }
}

const sanitizeCartItems = (raw) => {
  if (!Array.isArray(raw)) return []
  return raw
    .filter((item) => item && typeof item === 'object' && item.product)
    .map((item) => {
      const price = Number(item.price)
      const stock = Math.max(0, Number.parseInt(item.countInStock, 10) || 0)
      const rawQty = Math.max(1, Number.parseInt(item.qty, 10) || 1)
      const qty = stock > 0 ? Math.min(rawQty, stock) : rawQty
      return {
        ...item,
        product: String(item.product),
        name: String(item.name || 'Product'),
        image: typeof item.image === 'string' ? item.image : '',
        price: Number.isFinite(price) && price >= 0 ? price : 0,
        countInStock: stock,
        qty,
      }
    })
    .filter((item) => item.qty > 0)
}

const rawCartItems = readStorage('cartItems', [])
const rawShippingAddress = readStorage('shippingAddress', {})
const rawPaymentMethod = readStorage('paymentMethod', undefined)
const rawUserInfo = readStorage('userInfo', null)

const cartItemsFromStorage = sanitizeCartItems(rawCartItems)
const shippingAddressFromStorage =
  rawShippingAddress && typeof rawShippingAddress === 'object' && !Array.isArray(rawShippingAddress)
    ? rawShippingAddress
    : {}
const paymentMethodFromStorage =
  rawPaymentMethod === 'PayPal' || rawPaymentMethod === 'COD'
    ? rawPaymentMethod
    : undefined
const userInfoFromStorage =
  rawUserInfo && typeof rawUserInfo === 'object' && rawUserInfo._id ? rawUserInfo : null

const initialState = {
  cart: {
    cartItems: cartItemsFromStorage,
    shippingAddress: shippingAddressFromStorage,
    ...(paymentMethodFromStorage ? { paymentMethod: paymentMethodFromStorage } : {}),
  },
  userLogin: { userInfo: userInfoFromStorage },
}

const middleware = [thunk]

const store = createStore(
  reducer,
  initialState,
  composeWithDevTools(applyMiddleware(...middleware))
)

export default store
