import React from 'react'
import { createStore } from 'redux'
import { Provider } from 'react-redux'
import { MemoryRouter } from 'react-router-dom'
import { render } from '@testing-library/react'
import LoginScreen from './LoginScreen'

const renderLogin = (search, userInfo = null) => {
  const replace = jest.fn()
  const push = jest.fn()
  const state = {
    userLogin: { loading: false, error: null, userInfo },
  }
  const store = createStore((s = state) => s, state)

  render(
    <Provider store={store}>
      <MemoryRouter>
        <LoginScreen
          location={{ search }}
          history={{ replace, push }}
        />
      </MemoryRouter>
    </Provider>
  )

  return { replace, push }
}

test('normalizes relative redirect and replaces login history entry', () => {
  const { replace, push } = renderLogin('?redirect=shipping', {
    _id: 'u1',
    name: 'John',
    isAdmin: false,
  })
  expect(replace).toHaveBeenCalledWith('/shipping')
  expect(push).not.toHaveBeenCalled()
})

test('blocks protocol-relative open redirects', () => {
  const { replace } = renderLogin('?redirect=//evil.example/phish', {
    _id: 'u1',
    name: 'John',
    isAdmin: false,
  })
  expect(replace).toHaveBeenCalledWith('/')
})

test('redirects authenticated admin to requested admin route', () => {
  const { replace } = renderLogin('?redirect=%2Fadmin%2Fuserlist', {
    _id: 'a1',
    name: 'Admin',
    isAdmin: true,
  })
  expect(replace).toHaveBeenCalledWith('/admin/userlist')
})
