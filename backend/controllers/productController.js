import asyncHandler from 'express-async-handler'
import mongoose from 'mongoose'
import Product from '../models/productModel.js'
import { sameId } from '../utils/access.js'
import { routePattern, track } from '../utils/sentinel.js'

const escapeRegex = (value) => value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')

const parsePageNumber = (value) => {
  const parsed = Number.parseInt(value, 10)
  return Number.isFinite(parsed) && parsed > 0 ? parsed : 1
}

const buildSearchFilter = (rawKeyword) => {
  const trimmed = typeof rawKeyword === 'string' ? rawKeyword.trim() : ''
  if (!trimmed) return {}

  const pattern = { $regex: escapeRegex(trimmed), $options: 'i' }
  return {
    $or: [
      { name: pattern },
      { brand: pattern },
      { category: pattern },
      { description: pattern },
    ],
  }
}

// @desc    Fetch all products
// @route   GET /api/products
// @access  Public
const getProducts = asyncHandler(async (req, res) => {
  const pageSize = 8
  const page = parsePageNumber(req.query.pageNumber)
  const filter = buildSearchFilter(req.query.keyword)

  const [count, products] = await Promise.all([
    Product.countDocuments(filter),
    Product.find(filter)
      .sort({ createdAt: 'desc' })
      .limit(pageSize)
      .skip(pageSize * (page - 1)),
  ])

  res.json({ products, page, pages: Math.ceil(count / pageSize) })
})

// @desc    Fetch seller's products
// @route   GET /api/products/seller
// @access  Private/SellerAdmin
const getSellerProducts = asyncHandler(async (req, res) => {
  const pageSize = 10
  const page = parsePageNumber(req.query.pageNumber)
  const searchFilter = buildSearchFilter(req.query.keyword)
  const filter = req.user.isAdmin
    ? searchFilter
    : { ...searchFilter, user: req.user._id }

  const [count, products] = await Promise.all([
    Product.countDocuments(filter),
    Product.find(filter)
      .sort({ createdAt: 'desc' })
      .limit(pageSize)
      .skip(pageSize * (page - 1)),
  ])

  res.json({ products, page, pages: Math.ceil(count / pageSize) })
})

// @desc    Fetch single product
// @route   GET /api/products/:id
// @access  Public
const getProductById = asyncHandler(async (req, res) => {
  if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
    res.status(404)
    throw new Error('Product not found')
  }

  const product = await Product.findById(req.params.id)

  if (product) {
    res.json(product)
  } else {
    res.status(404)
    throw new Error('Product not found')
  }
})

const getRelatedProducts = asyncHandler(async (req, res) => {
  if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
    res.status(404)
    throw new Error('Product not found')
  }

  const product = await Product.findById(req.params.id).select('_id category')
  if (!product) {
    res.status(404)
    throw new Error('Product not found')
  }

  const relatedProducts = await Product.find({
    _id: { $ne: product._id },
    category: product.category,
    countInStock: { $gt: 0 },
  })
    .sort({ rating: -1, createdAt: -1 })
    .limit(4)

  res.json(relatedProducts)
})

// @desc    Delete a product
// @route   DELETE /api/products/:id
// @access  Private/Admin
const deleteProduct = asyncHandler(async (req, res) => {
  const product = await Product.findById(req.params.id)

  if (product) {
    if (!req.user.isAdmin && !sameId(product.user, req.user._id)) {
      track('AUTHZ_DENIED', req, {
        userId: req.user._id,
        metadata: { guard: 'ownership', route: routePattern(req), method: req.method },
      })
      res.status(403)
      throw new Error('Not authorized to delete this product')
    }
    await product.remove()
    if (req.user.isAdmin) {
      track('ADMIN_ACTION', req, {
        userId: req.user._id,
        metadata: { action: 'delete_product', target_id: String(product._id) },
      })
    }
    res.json({ message: 'Product removed' })
  } else {
    res.status(404)
    throw new Error('Product not found')
  }
})

// @desc    Create a product
// @route   POST /api/products
// @access  Private/Admin
const createProduct = asyncHandler(async (req, res) => {
  const product = new Product({
    name: 'Sample name',
    price: 0,
    user: req.user._id,
    image: '/images/sample.jpg',
    brand: 'Sample brand',
    category: 'Sample category',
    countInStock: 0,
    numReviews: 0,
    description: 'Sample description',
  })

  const createdProduct = await product.save()
  res.status(201).json(createdProduct)
})

// @desc    Update a product
// @route   PUT /api/products/:id
// @access  Private/Admin
const updateProduct = asyncHandler(async (req, res) => {
  const { name, price, description, image, brand, category, countInStock } =
    req.body

  const product = await Product.findById(req.params.id)

  if (product) {
    if (!req.user.isAdmin && !sameId(product.user, req.user._id)) {
      track('AUTHZ_DENIED', req, {
        userId: req.user._id,
        metadata: { guard: 'ownership', route: routePattern(req), method: req.method },
      })
      res.status(403)
      throw new Error('Not authorized to update this product')
    }
    product.name = name
    product.price = price
    product.description = description
    product.image = image
    product.brand = brand
    product.category = category
    product.countInStock = countInStock

    const updatedProduct = await product.save()
    res.json(updatedProduct)
  } else {
    res.status(404)
    throw new Error('Product not found')
  }
})

// @desc    Create new review
// @route   POST /api/products/:id/reviews
// @access  Private
const createProductReview = asyncHandler(async (req, res) => {
  const { rating, comment } = req.body

  const product = await Product.findById(req.params.id)

  if (product) {
    const alreadyReviewed = product.reviews.find(
      (r) => r.user.toString() === req.user._id.toString()
    )

    if (alreadyReviewed) {
      res.status(400)
      throw new Error('Product already reviewed')
    }

    const review = {
      name: req.user.name,
      rating: Number(rating),
      comment,
      user: req.user._id,
    }

    product.reviews.push(review)

    product.numReviews = product.reviews.length

    product.rating =
      product.reviews.reduce((acc, item) => item.rating + acc, 0) /
      product.reviews.length

    await product.save()
    track('REVIEW_CREATED', req, {
      userId: req.user._id,
      metadata: { product_id: String(product._id), rating: Number(rating) },
    })
    res.status(201).json({ message: 'Review added' })
  } else {
    res.status(404)
    throw new Error('Product not found')
  }
})

// @desc    Get top rated products
// @route   GET /api/products/top
// @access  Public
const getTopProducts = asyncHandler(async (req, res) => {
  const products = await Product.find({}).sort({ rating: -1 }).limit(5)

  res.json(products)
})

export {
  getProducts,
  getSellerProducts,
  getProductById,
  getRelatedProducts,
  deleteProduct,
  createProduct,
  updateProduct,
  createProductReview,
  getTopProducts,
}
