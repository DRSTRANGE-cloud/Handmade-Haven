import React from 'react';
import { createStore } from 'redux';
import { Provider } from 'react-redux';
import { MemoryRouter } from 'react-router-dom';
import { render } from '@testing-library/react';
import ProductCarousel from './ProductCarousel';

jest.mock('../actions/productActions', () => ({
  listTopProducts: () => ({ type: 'PRODUCT_TOP_LIST_REQUEST_MOCK' }),
}));

const products = [
  { _id: 'basket', name: 'Rustic Weave Basket', price: 1299, image: '/uploads/basket.jpg' },
  { _id: 'bowl', name: 'Blue Pottery Bowl', price: 899, image: '/uploads/bowl.jpg' },
];

test('every featured slide stacks its title above a round product image', () => {
  const initialState = {
    productTopRated: { loading: false, error: null, products },
  };
  const store = createStore((state = initialState) => state, initialState);
  const { container } = render(
    <Provider store={store}>
      <MemoryRouter>
        <ProductCarousel />
      </MemoryRouter>
    </Provider>
  );

  const slides = container.querySelectorAll('.carousel-item');
  expect(slides).toHaveLength(products.length);
  slides.forEach((slide) => {
    const link = slide.querySelector('.carousel_in');
    const title = link.querySelector('.carousel-product-title');
    const imageFrame = link.querySelector('.carousel-product-image');
    expect(title).not.toBeNull();
    expect(imageFrame).not.toBeNull();
    expect(title.compareDocumentPosition(imageFrame) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
  });
  expect(container.querySelectorAll('.carousel-indicators li')).toHaveLength(products.length);
});
