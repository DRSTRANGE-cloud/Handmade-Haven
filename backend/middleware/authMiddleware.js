import jwt from 'jsonwebtoken'
import asyncHandler from 'express-async-handler'
import User from '../models/userModel.js'
import { routePattern, track } from '../utils/sentinel.js'

const protect = asyncHandler(async (req, res, next) => {
  let token

  if (
    req.headers.authorization &&
    req.headers.authorization.startsWith('Bearer')
  ) {
    try {
      token = req.headers.authorization.split(' ')[1]

      const decoded = jwt.verify(token, process.env.JWT_SECRET)

      req.user = await User.findById(decoded.id).select('-password')

      next()
    } catch (error) {
      console.error(error)
      track('AUTHZ_DENIED', req, {
        metadata: { guard: 'protect', route: routePattern(req), method: req.method },
      })
      res.status(401)
      throw new Error('Not authorized, token failed')
    }
  }

  if (!token) {
    track('AUTHZ_DENIED', req, {
      metadata: { guard: 'protect', route: routePattern(req), method: req.method },
    })
    res.status(401)
    throw new Error('Not authorized, no token')
  }
})

const admin = (req, res, next) => {
  if (req.user && req.user.isAdmin) {
    next()
  } else {
    track('AUTHZ_DENIED', req, {
      userId: req.user?._id,
      metadata: { guard: 'admin', route: routePattern(req), method: req.method },
    })
    res.status(401)
    throw new Error('Not authorized as an admin')
  }
}

const admin_seller = (req, res, next) => {
  if (req.user && req.user.isAdminSeller) {
    next()
  } else {
    track('AUTHZ_DENIED', req, {
      userId: req.user?._id,
      metadata: {
        guard: 'admin_or_seller',
        route: routePattern(req),
        method: req.method,
      },
    })
    res.status(401)
    throw new Error('Not authorized as an admin seller')
  }
}

const admin_or_seller = (req, res, next) => {
  if (req.user && (req.user.isAdmin || req.user.isAdminSeller)) {
    next()
  } else {
    track('AUTHZ_DENIED', req, {
      userId: req.user?._id,
      metadata: {
        guard: 'admin_or_seller',
        route: routePattern(req),
        method: req.method,
      },
    })
    res.status(401)
    throw new Error('Not authorized as an admin')
  }
}

export { protect, admin, admin_seller, admin_or_seller }
