import express from 'express'
import {
  addOrderItems,
  getOrderById,
  updateOrderToPaid,
  switchOrderPaymentMethod,
  updateOrderToDelivered,
  getMyOrders,
  getOrders,
} from '../controllers/orderController.js'
import {
  protect,
  admin_or_seller,
} from '../middleware/authMiddleware.js'

const router = express.Router()

router
  .route('/')
  .post(protect, addOrderItems)
  .get(protect, admin_or_seller, getOrders)

router.route('/myorders').get(protect, getMyOrders)
router.route('/:id').get(protect, getOrderById)
router.route('/:id/pay').put(protect, updateOrderToPaid)
router.route('/:id/payment-method').put(protect, switchOrderPaymentMethod)
router
  .route('/:id/deliver')
  .put(protect, updateOrderToDelivered)

export default router
