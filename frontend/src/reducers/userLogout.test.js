import { cartReducer } from './cartReducers'
import { orderDetailsReducer, orderListReducer } from './orderReducers'
import { userLoginReducer, userUpdateReducer, userUpdateProfileReducer } from './userReducers'
import { USER_LOGOUT } from '../constants/userConstants'
import { ORDER_DETAILS_RESET, ORDER_LIST_RESET } from '../constants/orderConstants'

test('USER_LOGOUT clears in-memory auth, profile update, and cart state', () => {
  expect(userLoginReducer({ userInfo: { _id: 'a1', isAdmin: true } }, { type: USER_LOGOUT })).toEqual({})
  expect(userUpdateProfileReducer({ success: true, userInfo: { _id: 'a1' } }, { type: USER_LOGOUT })).toEqual({})
  expect(userUpdateReducer({ success: true, user: { _id: 'a1' } }, { type: USER_LOGOUT })).toEqual({ user: {} })
  expect(
    cartReducer(
      {
        cartItems: [{ product: 'p1', qty: 1 }],
        shippingAddress: { address: '123 Main' },
        paymentMethod: 'COD',
      },
      { type: USER_LOGOUT }
    )
  ).toEqual({ cartItems: [], shippingAddress: {} })
})

test('order reset actions clear stale admin and order details state', () => {
  expect(orderListReducer({ loading: false, orders: [{ _id: 'o1' }] }, { type: ORDER_LIST_RESET })).toEqual({ orders: [] })
  expect(orderDetailsReducer({ loading: false, order: { _id: 'o1' } }, { type: ORDER_DETAILS_RESET })).toEqual({
    loading: true,
    orderItems: [],
    shippingAddress: {},
  })
})
