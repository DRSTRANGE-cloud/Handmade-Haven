import React from 'react';
import { fireEvent, render } from '@testing-library/react';
import LoadingImage from './LoadingImage';

test('lazy images reserve their ratio and decode asynchronously', () => {
  const { getByAltText, container } = render(
    <LoadingImage src="/product.jpg" alt="woven basket" aspectRatio="1 / 1" />
  );
  const image = getByAltText('woven basket');
  expect(image.getAttribute('loading')).toBe('lazy');
  expect(image.getAttribute('decoding')).toBe('async');
  expect(container.firstChild.style.aspectRatio).toBe('1 / 1');
});

test('critical images can be eager loaded with high priority', () => {
  const { getByAltText } = render(
    <LoadingImage src="/hero.jpg" alt="featured craft" loading="eager" fetchPriority="high" />
  );
  expect(getByAltText('featured craft').getAttribute('loading')).toBe('eager');
  expect(getByAltText('featured craft').getAttribute('fetchpriority')).toBe('high');
});

test('image failures switch to the local fallback and clear the placeholder', () => {
  const { getByAltText, queryByLabelText, container } = render(
    <LoadingImage src="/missing.jpg" alt="product" />
  );
  fireEvent.error(getByAltText('product'));
  expect(getByAltText('product').getAttribute('src')).toMatch(/^data:image\/svg\+xml/);
  expect(container.querySelector('.loading-image-placeholder')).toBeNull();
  expect(queryByLabelText('product')).toBeNull();
});

test('changing src resets a previous failure state', () => {
  const { getByAltText, rerender } = render(
    <LoadingImage src="/missing.jpg" alt="product" />
  );
  fireEvent.error(getByAltText('product'));
  expect(getByAltText('product').getAttribute('src')).toMatch(/^data:image\/svg\+xml/);

  rerender(<LoadingImage src="/valid.jpg" alt="product" />);
  expect(getByAltText('product').getAttribute('src')).toBe('/valid.jpg');
});
