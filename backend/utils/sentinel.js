import { createHmac } from 'crypto'
import { isIP } from 'net'

const metadataAllowlist = {
  LOGIN_SUCCESS: ['role'],
  LOGOUT: [],
  LOGIN_FAILED: ['reason'],
  REGISTER: [],
  PROFILE_UPDATE: ['changed_fields'],
  ORDER_PLACED: [
    'order_id',
    'payment_method',
    'items_count',
    'items_total_client',
    'items_total_server',
    'first_order',
    'new_shipping_address',
  ],
  PAYMENT_SUCCESS: ['order_id', 'payment_method'],
  ORDER_DELIVERED: ['order_id', 'payment_method', 'actor_role'],
  ROLE_CHANGE: ['target_user_id', 'changes'],
  ADMIN_ACTION: ['action', 'target_id'],
  DATA_EXPORT: ['resource', 'record_count'],
  AUTHZ_DENIED: ['guard', 'route', 'method', 'order_id'],
  RATE_LIMITED: ['limiter'],
  REVIEW_CREATED: ['product_id', 'rating'],
  CONTACT_SUBMITTED: [],
}

const truncateString = (value, length = 200) => value.slice(0, length)

export const firstName = (value) => {
  if (typeof value !== 'string') return null
  const cleaned = value.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F-\u009F]/g, '').trim()
  if (!cleaned) return null
  const token = cleaned.split(/\s+/)[0].slice(0, 40)
  return token || null
}

export const normalizeIp = (value) => {
  if (typeof value !== 'string') return null
  let candidate = value.trim()
  if (!candidate) return null
  if (candidate.startsWith('[') && candidate.includes(']')) {
    candidate = candidate.slice(1, candidate.indexOf(']'))
  }
  const zoneIndex = candidate.indexOf('%')
  if (zoneIndex !== -1) candidate = candidate.slice(0, zoneIndex)
  if (candidate.toLowerCase().startsWith('::ffff:')) {
    const mapped = candidate.slice(7)
    if (isIP(mapped) === 4) return mapped
  }
  return isIP(candidate) ? candidate : null
}

const logFailure = (message) => {
  try {
    console.error(message)
  } catch {}
}

export const unknownEmailId = (email) => {
  try {
    if (!process.env.SENTINEL_ID_SECRET || typeof email !== 'string' || !email.trim()) return null
    return `unknown:${createHmac('sha256', process.env.SENTINEL_ID_SECRET)
      .update(email.toLowerCase())
      .digest('hex')
      .slice(0, 16)}`
  } catch {
    return null
  }
}

const emit = async (payload, url, apiKey) => {
  for (let attempt = 0; attempt < 2; attempt += 1) {
    const controller = new AbortController()
    const timeout = setTimeout(() => controller.abort(), 3000)
    try {
      const response = await fetch(url, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${apiKey}`,
        },
        body: JSON.stringify(payload),
        signal: controller.signal,
      })
      if (response.status === 201) return
      if (response.status >= 500 && attempt === 0) {
        clearTimeout(timeout)
        await new Promise((resolve) => setTimeout(resolve, 500))
        continue
      }
      logFailure(`Sentinel delivery failed: status ${response.status}`)
      return
    } catch (error) {
      if (attempt === 0) {
        clearTimeout(timeout)
        await new Promise((resolve) => setTimeout(resolve, 500))
        continue
      }
      logFailure(`Sentinel delivery failed: ${error?.name || 'Error'}`)
      return
    } finally {
      clearTimeout(timeout)
    }
  }
}

const routePattern = (req) => {
  const path = req?.route?.path
  return path == null ? '' : `${req.baseUrl || ''}${path}`
}

const cleanMetadata = (eventType, metadata) => {
  const allowedKeys = metadataAllowlist[eventType]
  if (!allowedKeys) return null
  return Object.fromEntries(
    Object.entries(metadata)
      .filter(([key]) => allowedKeys.includes(key))
      .map(([key, value]) => {
        if (typeof value === 'string') return [key, truncateString(value)]
        if (Array.isArray(value)) {
          return [key, value.map((item) => typeof item === 'string' ? truncateString(item) : item)]
        }
        return [key, value]
      })
  )
}

export const track = (eventType, req, { userId, userName, metadata = {} } = {}) => {
  try {
    if (process.env.SENTINEL_ENABLED !== 'true') return
    const { SENTINEL_API_URL, SENTINEL_APP_ID, SENTINEL_API_KEY } = process.env
    if (
      !SENTINEL_API_URL ||
      !SENTINEL_APP_ID ||
      !SENTINEL_API_KEY ||
      !process.env.SENTINEL_ID_SECRET
    ) return

    const filteredMetadata = cleanMetadata(eventType, metadata)
    if (filteredMetadata === null) return
    const normalizedUserId = userId == null ? null : String(userId)
    const isRealUserId =
      normalizedUserId !== null &&
      normalizedUserId !== '' &&
      !normalizedUserId.startsWith('unknown:')
    if (isRealUserId) {
      const sameReqUser =
        req?.user?._id != null && String(req.user._id) === normalizedUserId
      const label = firstName(userName) || (sameReqUser ? firstName(req.user?.name) : null)
      if (label) filteredMetadata.user_label = label
    }
    const payload = {
      application_id: SENTINEL_APP_ID,
      event_type: eventType,
      user_identifier: normalizedUserId,
      ip_address: normalizeIp(req?.ip),
      user_agent: truncateString(
        req?.get?.('user-agent') || req?.headers?.['user-agent'] || '',
        256
      ),
      device_name: null,
      location: null,
      metadata: filteredMetadata,
    }
    const url = `${SENTINEL_API_URL.replace(/\/+$/, '')}/v1/events`
    void emit(payload, url, SENTINEL_API_KEY).catch((error) => {
      logFailure(`Sentinel delivery failed: ${error?.name || 'Error'}`)
    })
  } catch (error) {
    logFailure(`Sentinel delivery failed: ${error?.name || 'Error'}`)
  }
}

export { routePattern }
