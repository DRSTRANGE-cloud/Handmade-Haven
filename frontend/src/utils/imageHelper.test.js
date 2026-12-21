import { getImageUrl } from './imageHelper'

test('normalizes Windows upload paths and missing leading slashes', () => {
  expect(getImageUrl('\\uploads\\pot.jpg')).toBe('http://localhost:5000/uploads/pot.jpg')
  expect(getImageUrl('uploads/lamp.png')).toBe('http://localhost:5000/uploads/lamp.png')
})

test('preserves absolute and data URLs without prepending API base URL', () => {
  expect(getImageUrl('https://cdn.example.com/item.jpg')).toBe('https://cdn.example.com/item.jpg')
  expect(getImageUrl('data:image/svg+xml,<svg></svg>')).toBe('data:image/svg+xml,<svg></svg>')
  expect(getImageUrl('')).toBe('')
})
