import React from 'react'
import { fireEvent, render } from '@testing-library/react'
import { MemoryRouter, Route } from 'react-router-dom'
import Product from './Product'

const product = {
  _id: 'woven-basket',
  name: 'Woven Basket',
  image: '/uploads/woven-basket.jpg',
  brand: 'Synthetic Artisan',
  rating: 4,
  numReviews: 2,
  price: 1299,
  countInStock: 4,
}

test('product card reserves a consistent image frame without changing image navigation', () => {
  const { container } = render(
    <MemoryRouter>
      <Product product={product} />
    </MemoryRouter>
  )

  const frame = container.querySelector('.product-image-container')
  const image = frame.querySelector('img')
  expect(frame.style.aspectRatio).toBe('4 / 3')
  expect(image.className).toContain('product_card_img')
  expect(image.getAttribute('loading')).toBe('lazy')
  expect(container.querySelector('a[href="/product/woven-basket"]')).not.toBeNull()
  expect(container.querySelector('button').disabled).toBe(false)
})

test('product card add to cart keeps the existing cart route and quantity', () => {
  const { container, getByTestId } = render(
    <MemoryRouter>
      <Product product={product} />
      <Route render={({ location }) => <span data-testid="location">{location.pathname}{location.search}</span>} />
    </MemoryRouter>
  )

  fireEvent.click(container.querySelector('button'))
  expect(getByTestId('location').textContent).toBe('/cart/woven-basket?qty=1')
})
