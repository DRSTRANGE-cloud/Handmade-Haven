import test from 'node:test'
import assert from 'node:assert/strict'
import { createHmac } from 'crypto'
import { normalizeIp, track, unknownEmailId } from './sentinel.js'

const originalConfig = {
  SENTINEL_ENABLED: process.env.SENTINEL_ENABLED,
  SENTINEL_API_URL: process.env.SENTINEL_API_URL,
  SENTINEL_APP_ID: process.env.SENTINEL_APP_ID,
  SENTINEL_API_KEY: process.env.SENTINEL_API_KEY,
  SENTINEL_ID_SECRET: process.env.SENTINEL_ID_SECRET,
}

const setConfig = (enabled = 'true') => {
  process.env.SENTINEL_ENABLED = enabled
  process.env.SENTINEL_API_URL = 'https://sentinel.example/'
  process.env.SENTINEL_APP_ID = 'handmade-haven-test'
  process.env.SENTINEL_API_KEY = 'test-key'
  process.env.SENTINEL_ID_SECRET = 'test-secret'
}

const request = {
  ip: '203.0.113.5',
  baseUrl: '/api/orders',
  route: { path: '/:id' },
  method: 'GET',
  get: () => 'u'.repeat(300),
}

const capture = async (eventType, metadata = {}, userId = 'user-1') => {
  const originalFetch = globalThis.fetch
  let requestOptions
  let requestUrl
  globalThis.fetch = async (url, options) => {
    requestUrl = url
    requestOptions = options
    return { status: 201 }
  }
  try {
    track(eventType, request, { userId, metadata })
    await new Promise((resolve) => setTimeout(resolve, 0))
    assert.equal(requestUrl, 'https://sentinel.example/v1/events')
    assert.equal(requestOptions.headers.Authorization, 'Bearer test-key')
    const payload = JSON.parse(requestOptions.body)
    assert.deepEqual(Object.keys(payload).sort(), [
      'application_id',
      'device_name',
      'event_type',
      'ip_address',
      'location',
      'metadata',
      'user_agent',
      'user_identifier',
    ])
    assert.equal(payload.application_id, 'handmade-haven-test')
    assert.equal(payload.user_identifier, userId)
    assert.equal(payload.ip_address, request.ip)
    assert.equal(payload.user_agent.length, 256)
    assert.equal(payload.device_name, null)
    assert.equal(payload.location, null)
    assert.equal(payload.event_type, eventType)
    return payload
  } finally {
    globalThis.fetch = originalFetch
  }
}

test.after(() => {
  for (const [key, value] of Object.entries(originalConfig)) {
    if (value === undefined) delete process.env[key]
    else process.env[key] = value
  }
})

test('LOGIN_SUCCESS payload matches the contract', async () => {
  setConfig()
  assert.deepEqual((await capture('LOGIN_SUCCESS', { role: 'seller', extra: true })).metadata,
    { role: 'seller' })
})

test('LOGIN_FAILED payload matches the contract', async () => {
  setConfig()
  assert.deepEqual((await capture('LOGIN_FAILED', { reason: 'bad_password', email: 'drop' })).metadata,
    { reason: 'bad_password' })
})

test('REGISTER payload matches the contract', async () => {
  setConfig()
  assert.deepEqual((await capture('REGISTER', { email: 'drop' })).metadata, {})
})

test('PROFILE_UPDATE payload matches the contract', async () => {
  setConfig()
  assert.deepEqual((await capture('PROFILE_UPDATE', {
    changed_fields: ['email', 'password'], password_value: 'drop',
  })).metadata, { changed_fields: ['email', 'password'] })
})

test('ORDER_PLACED payload matches the contract', async () => {
  setConfig()
  assert.deepEqual((await capture('ORDER_PLACED', {
    order_id: 'order-1', payment_method: 'COD', items_count: 2,
    items_total_client: 12.5, items_total_server: 13, first_order: true,
    new_shipping_address: true, email: 'drop',
  })).metadata, {
    order_id: 'order-1', payment_method: 'COD', items_count: 2,
    items_total_client: 12.5, items_total_server: 13, first_order: true,
    new_shipping_address: true,
  })
})

test('PAYMENT_SUCCESS payload matches the contract', async () => {
  setConfig()
  assert.deepEqual((await capture('PAYMENT_SUCCESS', {
    order_id: 'order-1', payment_method: 'PayPal', status: 'drop',
  })).metadata, { order_id: 'order-1', payment_method: 'PayPal' })
})

test('ORDER_DELIVERED payload matches the contract', async () => {
  setConfig()
  assert.deepEqual((await capture('ORDER_DELIVERED', {
    order_id: 'order-1', payment_method: 'COD', actor_role: 'seller',
  })).metadata, { order_id: 'order-1', payment_method: 'COD', actor_role: 'seller' })
})

test('ROLE_CHANGE payload matches the contract', async () => {
  setConfig()
  assert.deepEqual((await capture('ROLE_CHANGE', {
    target_user_id: 'user-2', changes: { isAdmin: { from: false, to: true } },
  })).metadata, {
    target_user_id: 'user-2', changes: { isAdmin: { from: false, to: true } },
  })
})

test('ADMIN_ACTION payload matches the contract', async () => {
  setConfig()
  assert.deepEqual((await capture('ADMIN_ACTION', {
    action: 'delete_user', target_id: 'user-2',
  })).metadata, { action: 'delete_user', target_id: 'user-2' })
})

test('DATA_EXPORT payload matches the contract', async () => {
  setConfig()
  assert.deepEqual((await capture('DATA_EXPORT', {
    resource: 'users', record_count: 7,
  })).metadata, { resource: 'users', record_count: 7 })
})

test('AUTHZ_DENIED payload matches the contract', async () => {
  setConfig()
  assert.deepEqual((await capture('AUTHZ_DENIED', {
    guard: 'ownership', route: '/api/orders/:id', method: 'GET',
    order_id: 'order-1', raw_url: '/api/orders/order-1?secret=x',
  }, null)).metadata, {
    guard: 'ownership', route: '/api/orders/:id', method: 'GET', order_id: 'order-1',
  })
})

test('RATE_LIMITED payload matches the contract', async () => {
  setConfig()
  assert.deepEqual((await capture('RATE_LIMITED', { limiter: 'login' })).metadata,
    { limiter: 'login' })
})

test('REVIEW_CREATED payload matches the contract', async () => {
  setConfig()
  assert.deepEqual((await capture('REVIEW_CREATED', {
    product_id: 'product-1', rating: 5, comment: 'drop',
  })).metadata, { product_id: 'product-1', rating: 5 })
})

test('CONTACT_SUBMITTED payload matches the contract', async () => {
  setConfig()
  assert.deepEqual((await capture('CONTACT_SUBMITTED', { email: 'drop' })).metadata, {})
})

test('LOGOUT payload matches the contract', async () => {
  setConfig()
  assert.deepEqual((await capture('LOGOUT', { ignored: 'drop' })).metadata, {})
})

test('does nothing when disabled', async () => {
  setConfig('false')
  const originalFetch = globalThis.fetch
  let called = false
  globalThis.fetch = async () => { called = true; return { status: 201 } }
  try {
    track('DATA_EXPORT', request, { metadata: { resource: 'users', record_count: 1 } })
    await new Promise((resolve) => setTimeout(resolve, 0))
    assert.equal(called, false)
  } finally {
    globalThis.fetch = originalFetch
  }
})

test('never throws when fetch fails', async () => {
  setConfig()
  const originalFetch = globalThis.fetch
  globalThis.fetch = async () => { throw new TypeError('network details') }
  try {
    assert.doesNotThrow(() => track('CONTACT_SUBMITTED', request))
    await new Promise((resolve) => setTimeout(resolve, 550))
  } finally {
    globalThis.fetch = originalFetch
  }
})

test('unknown email identifiers are stable HMAC prefixes', () => {
  setConfig()
  const expected = createHmac('sha256', 'test-secret')
    .update('person@example.com').digest('hex').slice(0, 16)
  assert.equal(unknownEmailId('PERSON@example.com'), `unknown:${expected}`)
  assert.equal(unknownEmailId('PERSON@example.com'), unknownEmailId('person@example.com'))
  assert.equal(unknownEmailId(undefined), null)
  assert.equal(unknownEmailId('   '), null)
})

test('never throws when Sentinel returns 500 or times out', async () => {
  setConfig()
  const originalFetch = globalThis.fetch
  let calls = 0
  globalThis.fetch = async () => {
    calls += 1
    return { status: 500 }
  }
  try {
    assert.doesNotThrow(() => track('CONTACT_SUBMITTED', request))
    await new Promise((resolve) => setTimeout(resolve, 550))
    assert.equal(calls, 2)
  } finally {
    globalThis.fetch = originalFetch
  }
})

test('logout route emits LOGOUT only for valid tokens and always returns 200', async (t) => {
  setConfig()
  const originalJwtSecret = process.env.JWT_SECRET
  process.env.JWT_SECRET = 'test-jwt-secret'
  const { default: express } = await import('express')
  const { default: jwt } = await import('jsonwebtoken')
  const { default: User } = await import('../models/userModel.js')
  const { default: userRoutes } = await import('../routes/userRoutes.js')

  t.mock.method(User, 'findById', (id) => {
    assert.equal(id, 'user-123')
    return {
      select(fields) {
        assert.equal(fields, 'name')
        return {
          lean: () => Promise.resolve({ name: 'Ada Lovelace' }),
        }
      },
    }
  })

  const originalFetch = globalThis.fetch
  const emitted = []
  globalThis.fetch = async (url, options) => {
    if (String(url).startsWith('https://sentinel.example')) {
      emitted.push(JSON.parse(options.body))
      return { status: 201 }
    }
    return originalFetch(url, options)
  }

  const app = express()
  app.use(express.json())
  app.use('/api/users', userRoutes)
  const server = await new Promise((resolve) => {
    const s = app.listen(0, '127.0.0.1', () => resolve(s))
  })
  const { port } = server.address()
  const baseUrl = `http://127.0.0.1:${port}`
  const validToken = jwt.sign({ id: 'user-123' }, 'test-jwt-secret', { expiresIn: '1h' })
  const expiredToken = jwt.sign({ id: 'user-123' }, 'test-jwt-secret', { expiresIn: '-1s' })

  try {
    const validRes = await fetch(`${baseUrl}/api/users/logout`, {
      method: 'POST',
      headers: { Authorization: `Bearer ${validToken}` },
    })
    assert.equal(validRes.status, 200)
    assert.deepEqual(await validRes.json(), { message: 'Logged out' })

    const invalidRes = await fetch(`${baseUrl}/api/users/logout`, {
      method: 'POST',
      headers: { Authorization: 'Bearer not-a-jwt' },
    })
    assert.equal(invalidRes.status, 200)
    assert.deepEqual(await invalidRes.json(), { message: 'Logged out' })

    const expiredRes = await fetch(`${baseUrl}/api/users/logout`, {
      method: 'POST',
      headers: { Authorization: `Bearer ${expiredToken}` },
    })
    assert.equal(expiredRes.status, 200)
    assert.deepEqual(await expiredRes.json(), { message: 'Logged out' })

    const missingRes = await fetch(`${baseUrl}/api/users/logout`, { method: 'POST' })
    assert.equal(missingRes.status, 200)
    assert.deepEqual(await missingRes.json(), { message: 'Logged out' })

    await new Promise((resolve) => setTimeout(resolve, 25))
    assert.equal(emitted.length, 1)
    assert.equal(emitted[0].event_type, 'LOGOUT')
    assert.equal(emitted[0].user_identifier, 'user-123')
    assert.deepEqual(emitted[0].metadata, { user_label: 'Ada' })
  } finally {
    await new Promise((resolve) => server.close(resolve))
    globalThis.fetch = originalFetch
    if (originalJwtSecret === undefined) delete process.env.JWT_SECRET
    else process.env.JWT_SECRET = originalJwtSecret
  }
})

test('normalizeIp handles IPv4, IPv6, loopbacks, mapped IPv4, and rejects malformed values', () => {
  assert.equal(normalizeIp('203.0.113.5'), '203.0.113.5')
  assert.equal(normalizeIp('127.0.0.1'), '127.0.0.1')
  assert.equal(normalizeIp('::1'), '::1')
  assert.equal(normalizeIp('2001:db8::1'), '2001:db8::1')
  assert.equal(normalizeIp('::ffff:203.0.113.5'), '203.0.113.5')
  assert.equal(normalizeIp('::FFFF:198.51.100.7'), '198.51.100.7')
  assert.equal(normalizeIp('[2001:db8::1]'), '2001:db8::1')
  assert.equal(normalizeIp('fe80::1%eth0'), 'fe80::1')
  assert.equal(normalizeIp('  192.0.2.10  '), '192.0.2.10')
  assert.equal(normalizeIp(''), null)
  assert.equal(normalizeIp(null), null)
  assert.equal(normalizeIp('not-an-ip'), null)
  assert.equal(normalizeIp('999.999.999.999'), null)
})

const captureWithOptions = async (eventType, req, options = {}) => {
  const originalFetch = globalThis.fetch
  let payload = null
  let called = false
  globalThis.fetch = async (_url, init) => {
    called = true
    payload = JSON.parse(init.body)
    return { status: 201 }
  }
  try {
    track(eventType, req, options)
    await new Promise((resolve) => setTimeout(resolve, 0))
    return { called, payload }
  } finally {
    globalThis.fetch = originalFetch
  }
}

test('user_label is added from userName and ignores caller-supplied metadata.user_label', async () => {
  setConfig()
  const { payload } = await captureWithOptions('LOGIN_SUCCESS', request, {
    userId: 'user-1',
    userName: 'Grace Hopper',
    metadata: { role: 'buyer', user_label: 'Spoofed' },
  })
  assert.deepEqual(payload.metadata, { role: 'buyer', user_label: 'Grace' })

  const { payload: spoofAttempt } = await captureWithOptions('LOGIN_SUCCESS', request, {
    userId: 'user-1',
    metadata: { role: 'buyer', user_label: 'Spoofed' },
  })
  assert.deepEqual(spoofAttempt.metadata, { role: 'buyer' })
})

test('user_label falls back to req.user.name only when req.user._id matches userId', async () => {
  setConfig()
  const matchedReq = { ...request, user: { _id: 'user-42', name: 'Asha Rao' } }
  const { payload: matched } = await captureWithOptions('REGISTER', matchedReq, {
    userId: 'user-42',
  })
  assert.deepEqual(matched.metadata, { user_label: 'Asha' })

  const mismatchedReq = { ...request, user: { _id: 'admin-1', name: 'Admin Name' } }
  const { payload: mismatched } = await captureWithOptions('REGISTER', mismatchedReq, {
    userId: 'user-42',
  })
  assert.deepEqual(mismatched.metadata, {})
})

test('user_label keeps only the first whitespace-separated token with control chars removed', async () => {
  setConfig()
  const { payload } = await captureWithOptions('LOGIN_SUCCESS', request, {
    userId: 'user-1',
    userName: '\u0000  Meera\u0007\nNair  ',
    metadata: { role: 'buyer' },
  })
  assert.equal(payload.metadata.user_label, 'Meera')

  const { payload: empty } = await captureWithOptions('LOGIN_SUCCESS', request, {
    userId: 'user-1',
    userName: '  \t\u0000\u001f  ',
    metadata: { role: 'buyer' },
  })
  assert.equal('user_label' in empty.metadata, false)
})

test('user_label is truncated at 40 characters', async () => {
  setConfig()
  const longFirst = 'A'.repeat(55)
  const { payload } = await captureWithOptions('REGISTER', request, {
    userId: 'user-1',
    userName: `${longFirst} Surname`,
  })
  assert.equal(payload.metadata.user_label, 'A'.repeat(40))
  assert.equal(payload.metadata.user_label.length, 40)
})

test('user_label is absent for null and unknown identifiers', async () => {
  setConfig()
  const { payload: nullId } = await captureWithOptions('LOGIN_FAILED', request, {
    userId: null,
    userName: 'Ghost User',
    metadata: { reason: 'unknown_user' },
  })
  assert.equal('user_label' in nullId.metadata, false)

  const unknownId = unknownEmailId('nobody@example.com')
  const { payload: unknown } = await captureWithOptions('LOGIN_FAILED', request, {
    userId: unknownId,
    userName: 'Ghost User',
    metadata: { reason: 'unknown_user' },
  })
  assert.equal('user_label' in unknown.metadata, false)
})

test('user_label is not emitted when telemetry is disabled', async () => {
  setConfig('false')
  const { called, payload } = await captureWithOptions('LOGIN_SUCCESS', request, {
    userId: 'user-1',
    userName: 'Grace Hopper',
    metadata: { role: 'buyer' },
  })
  assert.equal(called, false)
  assert.equal(payload, null)
})
