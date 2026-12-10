export const sameId = (left, right) =>
  left != null && right != null &&
  String(left._id || left) === String(right._id || right)

export const ownsOrderItem = (order, userId) =>
  order.orderItems.some((item) => sameId(item.sellerId, userId))

export const isOrderOwner = (order, userId) => sameId(order.user, userId)

export const isAdmin = (user) => Boolean(user?.isAdmin)
