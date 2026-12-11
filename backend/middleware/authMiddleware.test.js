import test from 'node:test'
import assert from 'node:assert/strict'
import { protect } from './authMiddleware.js'

test('unauthenticated order requests are rejected before controller access', async () => {
  let status
  let error
  const req = { headers: {}, method: 'GET', baseUrl: '/api/orders', route: { path: '/' } }
  const res = { status(code) { status = code; return this } }
  await protect(req, res, (nextError) => { error = nextError })

  assert.equal(status, 401)
  assert.equal(error.message, 'Not authorized, no token')
  assert.equal(req.user, undefined)
})
