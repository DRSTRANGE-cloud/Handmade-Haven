import React from 'react'
import { act } from 'react-dom/test-utils'
import { createStore } from 'redux'
import { Provider } from 'react-redux'
import { MemoryRouter } from 'react-router-dom'
import { render } from '@testing-library/react'
import HomeScreen from './HomeScreen'

const originalMatchMedia = window.matchMedia
const originalScroll = window.scroll

jest.mock('../actions/productActions', () => ({
  listProducts: () => ({ type: 'PRODUCT_LIST_REQUEST_MOCK' }),
}))

jest.mock('../components/ProductCarousel', () => {
  const React = require('react')
  return function ProductCarouselMock() {
    return React.createElement('div', { 'data-testid': 'featured-carousel' }, 'Featured products')
  }
})

jest.mock('../components/Services', () => () => null)
jest.mock('../components/About', () => () => null)
jest.mock('../components/Contact', () => () => null)
jest.mock('../components/Meta', () => () => null)

const product = {
  _id: 'product-1',
  name: 'Handmade Bowl',
  brand: 'Local artisan',
  image: '/images/bowl.jpg',
  rating: 4,
  numReviews: 3,
  price: 250,
  countInStock: 4,
}

const makeStore = (products = [product]) => {
  const state = {
    productList: { loading: false, error: null, products, page: 1, pages: 1 },
  }
  return createStore((current = state) => current, state)
}

const configureViewport = (matches) => {
  const mediaQuery = {
    matches,
    addEventListener: jest.fn(),
    removeEventListener: jest.fn(),
  }
  window.matchMedia = jest.fn(() => mediaQuery)
  window.scroll = jest.fn()
  return mediaQuery
}

const renderHome = (products) => render(
  <Provider store={makeStore(products)}>
    <MemoryRouter>
      <HomeScreen match={{ params: {} }} />
    </MemoryRouter>
  </Provider>
)

afterEach(() => {
  if (originalMatchMedia === undefined) delete window.matchMedia
  else window.matchMedia = originalMatchMedia
  if (originalScroll === undefined) delete window.scroll
  else window.scroll = originalScroll
})

describe('HomeScreen product discovery', () => {
  test.each([390, 768])('mobile viewport %ipx shows one product discovery list', (width) => {
    configureViewport(width <= 768)
    const { container } = renderHome()

    expect(container.querySelector('[data-testid="featured-carousel"]')).toBeNull()
    expect(container.textContent).toContain('Popular Products')
    expect(container.textContent).toContain('Handmade Bowl')
    expect(container.querySelector('a[href="/product/product-1"]')).not.toBeNull()
  })

  test.each([1024, 1440])('desktop viewport %ipx keeps the featured carousel and product list', (width) => {
    configureViewport(width <= 768)
    const { container } = renderHome()

    expect(container.querySelector('[data-testid="featured-carousel"]')).not.toBeNull()
    expect(container.textContent).toContain('Popular Products')
    expect(container.querySelector('a[href="/product/product-1"]')).not.toBeNull()
  })

  test('removes the featured carousel when the viewport becomes mobile', () => {
    const mediaQuery = configureViewport(false)
    const { container } = renderHome()
    const onChange = mediaQuery.addEventListener.mock.calls[0][1]

    expect(container.querySelector('[data-testid="featured-carousel"]')).not.toBeNull()
    act(() => onChange({ matches: true }))
    expect(container.querySelector('[data-testid="featured-carousel"]')).toBeNull()
    expect(container.querySelector('a[href="/product/product-1"]')).not.toBeNull()
  })

  test('shows an explicit empty state when search returns no products', () => {
    configureViewport(true)
    const { container } = renderHome([])

    expect(container.textContent).toContain('No products found.')
    expect(container.querySelector('.product_card')).toBeNull()
  })
})
