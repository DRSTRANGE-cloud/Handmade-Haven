import React from 'react'
import { fireEvent, render } from '@testing-library/react'
import { MemoryRouter, Route } from 'react-router-dom'
import SearchBox from './SearchBox'

test('trims and URL-encodes search queries with special characters', () => {
  const push = jest.fn()
  const { getByRole } = render(
    <MemoryRouter initialEntries={['/']}>
      <SearchBox history={{ push }} />
    </MemoryRouter>
  )

  const input = getByRole('textbox', { name: 'Search products' })
  fireEvent.change(input, { target: { value: '  cup & saucer  ' } })
  fireEvent.submit(input.closest('form'))

  expect(push).toHaveBeenCalledWith('/search/cup%20%26%20saucer')
})

test('submitting whitespace returns to home and clears input', () => {
  const { getByRole, getByTestId } = render(
    <MemoryRouter initialEntries={['/search/pottery']}>
      <Route
        render={({ history, location }) => (
          <>
            <SearchBox history={history} />
            <span data-testid="path">{location.pathname}</span>
          </>
        )}
      />
    </MemoryRouter>
  )

  const input = getByRole('textbox', { name: 'Search products' })
  expect(input.value).toBe('pottery')

  fireEvent.change(input, { target: { value: '   ' } })
  fireEvent.submit(input.closest('form'))

  expect(getByTestId('path').textContent).toBe('/')
  expect(input.value).toBe('')
})
