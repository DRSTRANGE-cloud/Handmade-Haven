import asyncHandler from 'express-async-handler'
import generateToken from '../utils/generateToken.js'
import User from '../models/userModel.js'
import { track, unknownEmailId } from '../utils/sentinel.js'

const getRole = (user) =>
  user.isAdmin ? 'admin' : user.isAdminSeller ? 'seller' : 'buyer'

// @desc    Auth user & get token
// @route   POST /api/users/login
// @access  Public
const authUser = asyncHandler(async (req, res) => {
  const { email, password } = req.body

  const user = await User.findOne({ email })

  if (user && (await user.matchPassword(password))) {
    track('LOGIN_SUCCESS', req, {
      userId: user._id,
      userName: user.name,
      metadata: { role: getRole(user) },
    })
    res.json({
      _id: user._id,
      name: user.name,
      email: user.email,
      isAdmin: user.isAdmin,
      isAdminSeller: user.isAdminSeller,
      token: generateToken(user._id),
    })
  } else {
    track('LOGIN_FAILED', req, {
      userId: user?._id || unknownEmailId(email),
      ...(user ? { userName: user.name } : {}),
      metadata: { reason: user ? 'bad_password' : 'unknown_user' },
    })
    res.status(401)
    throw new Error('Invalid email or password')
  }
})

// @desc    Register a new user
// @route   POST /api/users
// @access  Public
const registerUser = asyncHandler(async (req, res) => {
  const { name, email, password } = req.body

  const userExists = await User.findOne({ email })

  if (userExists) {
    res.status(400)
    throw new Error('User already exists')
  }

  const user = await User.create({
    name,
    email,
    password,
  })

  if (user) {
    track('REGISTER', req, { userId: user._id, userName: user.name })
    res.status(201).json({
      _id: user._id,
      name: user.name,
      email: user.email,
      isAdmin: user.isAdmin,
      isAdminSeller: user.isAdminSeller,
      token: generateToken(user._id),
    })
  } else {
    res.status(400)
    throw new Error('Invalid user data')
  }
})

// @desc    Get user profile
// @route   GET /api/users/profile
// @access  Private
const getUserProfile = asyncHandler(async (req, res) => {
  const user = await User.findById(req.user._id)

  if (user) {
    res.json({
      _id: user._id,
      name: user.name,
      email: user.email,
      isAdmin: user.isAdmin,
      isAdminSeller: user.isAdminSeller,
    })
  } else {
    res.status(404)
    throw new Error('User not found')
  }
})

// @desc    Update user profile
// @route   PUT /api/users/profile
// @access  Private
const updateUserProfile = asyncHandler(async (req, res) => {
  const user = await User.findById(req.user._id)

  if (user) {
    const changedFields = []
    if (req.body.name && req.body.name !== user.name) changedFields.push('name')
    if (req.body.email && req.body.email !== user.email) changedFields.push('email')
    if (req.body.password) changedFields.push('password')
    user.name = req.body.name || user.name
    user.email = req.body.email || user.email
    if (req.body.password) {
      user.password = req.body.password
    }

    const updatedUser = await user.save()

    track('PROFILE_UPDATE', req, {
      userId: updatedUser._id,
      metadata: { changed_fields: changedFields },
    })

    res.json({
      _id: updatedUser._id,
      name: updatedUser.name,
      email: updatedUser.email,
      isAdmin: updatedUser.isAdmin,
      isAdminSeller: updatedUser.isAdminSeller,
      token: generateToken(updatedUser._id),
    })
  } else {
    res.status(404)
    throw new Error('User not found')
  }
})

// @desc    Get all users
// @route   GET /api/users
// @access  Private/Admin
const getUsers = asyncHandler(async (req, res) => {
  const users = await User.find({}).select('-password')
  track('DATA_EXPORT', req, {
    userId: req.user._id,
    metadata: { resource: 'users', record_count: users.length },
  })
  res.json(users)
})

// @desc    Delete user
// @route   DELETE /api/users/:id
// @access  Private/Admin
const deleteUser = asyncHandler(async (req, res) => {
  const user = await User.findById(req.params.id)

  if (user) {
    await user.remove()
    track('ADMIN_ACTION', req, {
      userId: req.user._id,
      metadata: { action: 'delete_user', target_id: String(user._id) },
    })
    res.json({ message: 'User removed' })
  } else {
    res.status(404)
    throw new Error('User not found')
  }
})

// @desc    Get user by ID
// @route   GET /api/users/:id
// @access  Private/Admin
const getUserById = asyncHandler(async (req, res) => {
  const user = await User.findById(req.params.id).select('-password')

  if (user) {
    res.json(user)
  } else {
    res.status(404)
    throw new Error('User not found')
  }
})

// @desc    Update user
// @route   PUT /api/users/:id
// @access  Private/Admin
const updateUser = asyncHandler(async (req, res) => {
  const user = await User.findById(req.params.id)

  if (user) {
    const previousRoleFlags = {
      isAdmin: user.isAdmin,
      isAdminSeller: user.isAdminSeller,
    }
    user.name = req.body.name || user.name
    user.email = req.body.email || user.email
    user.isAdmin = req.body.isAdmin
    user.isAdminSeller = req.body.isAdminSeller

    const updatedUser = await user.save()
    const changes = {}
    if (updatedUser.isAdmin !== previousRoleFlags.isAdmin) {
      changes.isAdmin = {
        from: previousRoleFlags.isAdmin,
        to: updatedUser.isAdmin,
      }
    }
    if (updatedUser.isAdminSeller !== previousRoleFlags.isAdminSeller) {
      changes.isAdminSeller = {
        from: previousRoleFlags.isAdminSeller,
        to: updatedUser.isAdminSeller,
      }
    }

    if (Object.keys(changes).length) {
      track('ROLE_CHANGE', req, {
        userId: req.user._id,
        metadata: {
          target_user_id: String(updatedUser._id),
          changes,
        },
      })
    }

    res.json({
      _id: updatedUser._id,
      name: updatedUser.name,
      email: updatedUser.email,
      isAdmin: updatedUser.isAdmin,
      isAdminSeller: updatedUser.isAdminSeller,
    })
  } else {
    res.status(404)
    throw new Error('User not found')
  }
})

export {
  authUser,
  registerUser,
  getUserProfile,
  updateUserProfile,
  getUsers,
  deleteUser,
  getUserById,
  updateUser,
}
