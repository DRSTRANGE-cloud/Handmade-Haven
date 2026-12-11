export const sellerProductsFilter = (sellerId, productIds) => ({
  user: sellerId,
  ...(productIds ? { _id: { $in: productIds } } : {}),
})

export const ordersForProductsFilter = (productIds) => ({
  'orderItems.product': { $in: productIds },
})

export const orderForProductsFilter = (orderId, productIds) => ({
  _id: orderId,
  ...ordersForProductsFilter(productIds),
})

export const toSellerOrderView = (order, sellerProductIds, sellerId) => {
  const source = typeof order.toObject === 'function' ? order.toObject() : order
  const ownProducts = new Set(sellerProductIds.map(String))
  const orderItems = (source.orderItems || [])
    .filter((item) => ownProducts.has(String(item.product?._id || item.product)))
    .map(({ sellerId: _sellerId, ...item }) => item)

  const fulfillment = (source.sellerFulfillments || []).find(
    (item) => String(item.sellerId?._id || item.sellerId) === String(sellerId)
  )
  const itemsPrice = Math.round(
    orderItems.reduce((sum, item) => sum + Number(item.price) * Number(item.qty), 0) * 100
  ) / 100

  return {
    _id: source._id,
    user: source.user
      ? { name: source.user.name }
      : undefined,
    shippingAddress: source.shippingAddress,
    paymentMethod: source.paymentMethod,
    isPaid: Boolean(source.isPaid),
    paidAt: source.paidAt,
    isDelivered: fulfillment ? Boolean(fulfillment.isDelivered) : Boolean(source.isDelivered),
    deliveredAt: fulfillment?.deliveredAt || source.deliveredAt,
    createdAt: source.createdAt,
    updatedAt: source.updatedAt,
    orderItems,
    itemsPrice,
    totalPrice: itemsPrice,
  }
}
