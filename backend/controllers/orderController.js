import asyncHandler from "express-async-handler";
import mongoose from "mongoose";
import Order from "../models/orderModel.js";
import Product from "../models/productModel.js"; 
import { isAdmin } from "../utils/access.js";
import {
  orderForProductsFilter,
  ordersForProductsFilter,
  sellerProductsFilter,
  toSellerOrderView,
} from "../utils/sellerOrderAccess.js";
import { routePattern, track } from "../utils/sentinel.js";

const invalidOrderId = (req, res) => {
  if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
    res.status(404)
    throw new Error('Order not found')
  }
}

const getSellerProducts = async (sellerId, productIds) => {
  const products = await Product.find(sellerProductsFilter(sellerId, productIds))
    .select('_id user')
  return products
}

const trackOrderAccessDenied = (req) => {
  track('AUTHZ_DENIED', req, {
    userId: req.user._id,
    metadata: {
      guard: 'ownership',
      route: routePattern(req),
      method: req.method,
      order_id: String(req.params.id),
    },
  })
}

export const confirmCOD = asyncHandler(async (req, res) => {
  const order = await Order.findById(req.params.id)
  if (!order) {
    if (!isAdmin(req.user)) trackOrderAccessDenied(req)
    res.status(404)
    throw new Error('Order not found')
  }

  if (order.paymentMethod !== 'COD') {
    res.status(400)
    throw new Error('Order is not COD')
  }
  order.isPaid = false // COD is paid on delivery
  order.paymentResult = {
    id: `COD-${Date.now()}`,
    status: 'COD_CONFIRMED',
    update_time: new Date().toISOString(),
    email_address: order.user.email,
  }
  const updatedOrder = await order.save()
  res.json(updatedOrder)
})
// @desc    Mark order as delivered (Admin/Seller)
// @route   PUT /api/orders/:id/deliver
// @access  Private/Admin or Seller

export const updateOrderToDelivered = asyncHandler(async (req, res) => {
  invalidOrderId(req, res)
  const adminActor = isAdmin(req.user)
  let order
  let sellerProductIds = []

  if (adminActor) {
    order = await Order.findById(req.params.id)
  } else if (req.user.isAdminSeller) {
    const sellerProducts = await getSellerProducts(req.user._id)
    sellerProductIds = sellerProducts.map((product) => product._id)
    if (sellerProductIds.length) {
      order = await Order.findOne(orderForProductsFilter(req.params.id, sellerProductIds))
    }
  }

  if (!order) {
    if (!adminActor) trackOrderAccessDenied(req)
    res.status(404)
    throw new Error('Order not found')
  }

  if (adminActor) {
    if (order.paymentMethod === 'COD' && !order.isPaid) {
      order.isPaid = true
      order.paidAt = Date.now()
      order.paymentResult = {
        id: `COD-${order._id}`,
        status: 'PAID_ON_DELIVERY',
        update_time: new Date().toISOString(),
      }
    }

    order.isDelivered = true
    order.deliveredAt = Date.now()
  } else {
    const now = Date.now()
    const fulfillment = order.sellerFulfillments.find(
      (item) => String(item.sellerId) === String(req.user._id)
    )

    if (fulfillment) {
      fulfillment.isDelivered = true
      fulfillment.deliveredAt = now
    } else {
      order.sellerFulfillments.push({
        sellerId: req.user._id,
        isDelivered: true,
        deliveredAt: now,
      })
    }

    const orderedProductIds = [...new Set(order.orderItems.map((item) => String(item.product)))]
    const orderProducts = await Product.find({ _id: { $in: orderedProductIds } }).select('_id user')
    const sellerIds = [...new Set(orderProducts.map((product) => String(product.user)))]
    const allProductsResolved = orderProducts.length === orderedProductIds.length
    const allSellersDelivered = allProductsResolved && sellerIds.length > 0 && sellerIds.every(
      (sellerId) => sellerId === String(req.user._id) || order.sellerFulfillments.some(
        (item) => String(item.sellerId) === sellerId && item.isDelivered
      )
    )

    if (allSellersDelivered) {
      order.isDelivered = true
      order.deliveredAt = now
      if (order.paymentMethod === 'COD' && !order.isPaid) {
        order.isPaid = true
        order.paidAt = now
        order.paymentResult = {
          id: `COD-${order._id}`,
          status: 'PAID_ON_DELIVERY',
          update_time: new Date(now).toISOString(),
        }
      }
    }
  }

  const updatedOrder = await order.save()

  track('ORDER_DELIVERED', req, {
    userId: req.user._id,
    metadata: {
      order_id: String(updatedOrder._id),
      payment_method: updatedOrder.paymentMethod,
      actor_role: adminActor ? 'admin' : 'seller',
    },
  })
  if (adminActor) {
    res.json(updatedOrder)
  } else {
    res.json(toSellerOrderView(updatedOrder, sellerProductIds, req.user._id))
  }
})

const ALLOWED_PAYMENT_METHODS = ['PayPal', 'COD']

const roundCurrency = (value) => Math.round((Number(value) + Number.EPSILON) * 100) / 100

const isValidShippingAddress = (shippingAddress) => Boolean(
  shippingAddress &&
  typeof shippingAddress === 'object' &&
  String(shippingAddress.address || '').trim() &&
  String(shippingAddress.city || '').trim() &&
  String(shippingAddress.postalCode || '').trim() &&
  String(shippingAddress.country || '').trim()
)

const addOrderItems = asyncHandler(async (req, res) => {
  const {
    orderItems,
    shippingAddress,
    paymentMethod,
  } = req.body;

  if (!ALLOWED_PAYMENT_METHODS.includes(paymentMethod)) {
    res.status(400)
    throw new Error('Invalid payment method')
  }

  if (!isValidShippingAddress(shippingAddress)) {
    res.status(400)
    throw new Error('Valid shipping address is required')
  }

  if (!Array.isArray(orderItems) || orderItems.length === 0) {
    res.status(400);
    throw new Error("No order items");
  }

  // Validate all items and stock before mutating inventory
  const resolvedItems = []
  let itemsTotalServer = 0
  for (const item of orderItems) {
    const qty = Number(item.qty)
    if (!mongoose.Types.ObjectId.isValid(item.product)) {
      res.status(400)
      throw new Error('Invalid product in order')
    }
    if (!Number.isInteger(qty) || qty <= 0) {
      res.status(400)
      throw new Error('Invalid item quantity')
    }
    const product = await Product.findById(item.product);
    if (!product) {
      res.status(404)
      throw new Error('Product not found')
    }
    if (product.countInStock < qty) {
      res.status(400);
      throw new Error(`Not enough stock for ${product.name}`);
    }
    itemsTotalServer += Number(product.price) * qty
    resolvedItems.push({ product, qty })
  }

  const safeOrderItems = []
  for (const { product, qty } of resolvedItems) {
    product.countInStock -= qty;
    await product.save();
    safeOrderItems.push({
      name: product.name,
      qty,
      image: product.image,
      price: Number(product.price),
      product: product._id,
    })
  }

  itemsTotalServer = roundCurrency(itemsTotalServer)
  const shippingPriceServer = roundCurrency(itemsTotalServer > 100 ? 0 : 100)
  const totalPriceServer = roundCurrency(itemsTotalServer + shippingPriceServer)

  const previousOrder = await Order.findOne({ user: req.user._id }).sort({ createdAt: 'desc' })
  const createdAtAddress = previousOrder?.shippingAddress
  const newShippingAddress = !createdAtAddress ||
    ['address', 'city', 'postalCode', 'country'].some(
      (key) => createdAtAddress[key] !== shippingAddress?.[key]
    )

  const order = new Order({
    orderItems: safeOrderItems,
    user: req.user._id,
    shippingAddress,
    paymentMethod,
    itemsPrice: itemsTotalServer,
    shippingPrice: shippingPriceServer,
    totalPrice: totalPriceServer,
  });

  const createdOrder = await order.save();
  track('ORDER_PLACED', req, {
    userId: req.user._id,
    metadata: {
      items_total_server: itemsTotalServer,
      items_total_client: req.body.itemsPrice,
      order_id: String(createdOrder._id),
      payment_method: paymentMethod,
      items_count: orderItems.length,
      first_order: !previousOrder,
      new_shipping_address: newShippingAddress,
    },
  })
  res.status(201).json(createdOrder);
});

const getOrderById = asyncHandler(async (req, res) => {
  invalidOrderId(req, res)

  if (isAdmin(req.user)) {
    const order = await Order.findById(req.params.id).populate('user', 'name email')
    if (order) return res.json(order)
  } else if (req.user.isAdminSeller) {
    const sellerProducts = await getSellerProducts(req.user._id)
    const sellerProductIds = sellerProducts.map((product) => product._id)
    if (sellerProductIds.length) {
      const order = await Order.findOne(
        orderForProductsFilter(req.params.id, sellerProductIds)
      ).populate('user', 'name')
      if (order) return res.json(toSellerOrderView(order, sellerProductIds, req.user._id))
    }
  } else {
    const order = await Order.findOne({ _id: req.params.id, user: req.user._id })
      .populate('user', 'name email')
    if (order) return res.json(order)
  }

  res.status(404)
  if (!isAdmin(req.user)) trackOrderAccessDenied(req)
  throw new Error('Order not found')
});

const switchOrderPaymentMethod = asyncHandler(async (req, res) => {
  invalidOrderId(req, res)
  const { paymentMethod } = req.body

  if (paymentMethod !== 'COD') {
    res.status(400)
    throw new Error('Only Cash on Delivery (COD) fallback is supported')
  }

  const order = isAdmin(req.user)
    ? await Order.findById(req.params.id).populate('user', 'name email')
    : await Order.findOne({ _id: req.params.id, user: req.user._id }).populate('user', 'name email')

  if (!order) {
    if (!isAdmin(req.user)) trackOrderAccessDenied(req)
    res.status(404)
    throw new Error('Order not found')
  }

  if (order.isPaid) {
    res.status(400)
    throw new Error('Order is already paid')
  }

  if (order.isDelivered) {
    res.status(400)
    throw new Error('Order is already delivered')
  }

  if (!Array.isArray(order.orderItems) || order.orderItems.length === 0) {
    res.status(400)
    throw new Error('Order has no items')
  }

  if (!isValidShippingAddress(order.shippingAddress)) {
    res.status(400)
    throw new Error('Valid shipping address is required for Cash on Delivery')
  }

  const itemsTotal = roundCurrency(
    order.orderItems.reduce((acc, item) => acc + Number(item.price) * Number(item.qty), 0)
  )
  const shippingPrice = roundCurrency(itemsTotal > 100 ? 0 : 100)
  const totalPrice = roundCurrency(itemsTotal + shippingPrice)

  if (totalPrice <= 0) {
    res.status(400)
    throw new Error('Order is not eligible for Cash on Delivery')
  }

  order.paymentMethod = 'COD'
  order.isPaid = false
  order.paidAt = undefined
  order.shippingPrice = shippingPrice
  order.totalPrice = totalPrice
  order.paymentResult = {
    id: `COD-${order._id}`,
    status: 'COD_PENDING',
    update_time: new Date().toISOString(),
    email_address: order.user?.email,
  }

  const updatedOrder = await order.save()
  res.json(updatedOrder)
})

const updateOrderToPaid = asyncHandler(async (req, res) => {
  invalidOrderId(req, res)
  const order = isAdmin(req.user)
    ? await Order.findById(req.params.id)
    : await Order.findOne({ _id: req.params.id, user: req.user._id })

  if (order) {
    if (order.isPaid) {
      res.status(400)
      throw new Error('Order is already paid')
    }
    if (order.paymentMethod === 'COD') {
      res.status(400)
      throw new Error('Cash on Delivery orders cannot be marked paid via online checkout')
    }
    if (!req.body?.id || String(req.body.status || '').toUpperCase() !== 'COMPLETED') {
      res.status(400)
      throw new Error('Payment was not completed')
    }

    order.isPaid = true;
    order.paidAt = Date.now();
    order.paymentResult = {
      id: String(req.body.id),
      status: String(req.body.status),
      update_time: req.body.update_time || new Date().toISOString(),
      email_address: req.body.payer?.email_address,
    };

    const updatedOrder = await order.save();
    track('PAYMENT_SUCCESS', req, {
      userId: req.user._id,
      metadata: {
        order_id: String(updatedOrder._id),
        payment_method: updatedOrder.paymentMethod,
      },
    })
    res.json(updatedOrder);
  } else {
    if (!isAdmin(req.user)) trackOrderAccessDenied(req)
    res.status(404);
    throw new Error("Order not found");
  }
});

const getMyOrders = asyncHandler(async (req, res) => {
  const orders = await Order.find({ user: req.user._id }).sort({
    createdAt: "desc",
  });
  res.json(orders);
});

const getOrders = asyncHandler(async (req, res) => {
  let orders
  if (isAdmin(req.user)) {
    orders = await Order.find({})
      .sort({ createdAt: 'desc' })
      .populate('user', 'id name')
  } else {
    const sellerProducts = await getSellerProducts(req.user._id)
    const sellerProductIds = sellerProducts.map((product) => product._id)
    if (!sellerProductIds.length) return res.json([])

    orders = await Order.find(ordersForProductsFilter(sellerProductIds))
      .sort({ createdAt: 'desc' })
      .populate('user', 'name')
    orders = orders.map((order) =>
      toSellerOrderView(order, sellerProductIds, req.user._id)
    )
  }
  if (req.user.isAdmin) {
    track('DATA_EXPORT', req, {
      userId: req.user._id,
      metadata: { resource: 'orders', record_count: orders.length },
    })
  }
  res.json(orders);
});

export {
  addOrderItems,
  getOrderById,
  updateOrderToPaid,
  switchOrderPaymentMethod,
  getMyOrders,
  getOrders,
};
