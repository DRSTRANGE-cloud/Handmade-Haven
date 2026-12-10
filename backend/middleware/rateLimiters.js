import { rateLimit } from 'express-rate-limit'
import { track } from '../utils/sentinel.js'

const createLimiter = (windowMs, limit, limiter) =>
  rateLimit({
    windowMs,
    limit: limiter === 'login'
      ? () => Number(process.env.LOGIN_RATE_LIMIT_MAX) || 10
      : limit,
    skipSuccessfulRequests: limiter === 'login',
    handler: (req, res) => {
      track('RATE_LIMITED', req, { metadata: { limiter } })
      res.status(429).json({ message: 'Too many requests' })
    },
  })

export const loginLimiter = createLimiter(
  15 * 60 * 1000,
  Number(process.env.LOGIN_RATE_LIMIT_MAX) || 10,
  'login'
)

export const contactLimiter = createLimiter(
  60 * 60 * 1000,
  5,
  'contact'
)
