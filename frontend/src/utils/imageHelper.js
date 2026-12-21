const BASE_URL = process.env.NODE_ENV === 'production'
  ? 'https://handmade-haven-6ygd.onrender.com'
  : 'http://localhost:5000'

export const getImageUrl = (imagePath) => {
  if (!imagePath) return ''
  const trimmed = String(imagePath).trim()
  if (/^(https?:|data:|blob:)/i.test(trimmed)) return trimmed
  const fixedPath = trimmed.replace(/\\/g, '/')
  const normalizedPath = fixedPath.startsWith('/') ? fixedPath : `/${fixedPath}`
  return `${BASE_URL}${normalizedPath}`
}