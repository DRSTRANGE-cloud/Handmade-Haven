import express from 'express'
import jwt from 'jsonwebtoken'
import { track } from '../utils/sentinel.js'
import User from '../models/userModel.js'
const router = express.Router()
import {
  authUser,
  registerUser,
  getUserProfile,
  updateUserProfile,
  getUsers,
  deleteUser,
  getUserById,
  updateUser,
} from '../controllers/userController.js'
import { protect, admin } from '../middleware/authMiddleware.js'
import { loginLimiter } from '../middleware/rateLimiters.js'

router.route('/').post(registerUser).get(protect, admin, getUsers)
router.post('/login', loginLimiter, authUser)
router.post('/logout', (req, res) => {
  const authorization = req.headers.authorization
  const token = typeof authorization === 'string' && authorization.startsWith('Bearer ')
    ? authorization.split(' ')[1]
    : null
  if (token) {
    try {
      const decoded = jwt.verify(token, process.env.JWT_SECRET)
      if (decoded?.id) {
        User.findById(decoded.id)
          .select('name')
          .lean()
          .then((user) => {
            track('LOGOUT', req, { userId: decoded.id, userName: user?.name })
          })
          .catch(() => {
            track('LOGOUT', req, { userId: decoded.id })
          })
      }
    } catch {}
  }
  res.status(200).json({ message: 'Logged out' })
})
router
  .route('/profile')
  .get(protect, getUserProfile)
  .put(protect, updateUserProfile)
router
  .route('/:id')
  .delete(protect, admin, deleteUser)
  .get(protect, admin, getUserById)
  .put(protect, admin, updateUser)

export default router
