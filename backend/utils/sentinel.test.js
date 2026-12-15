import test from 'node:test'
import assert from 'node:assert/strict'
import { createHmac } from 'crypto'
import { track, unknownEmailId } from './sentinel.js'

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
})
