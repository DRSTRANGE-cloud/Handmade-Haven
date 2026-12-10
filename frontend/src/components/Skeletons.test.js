import React from 'react';
import { render } from '@testing-library/react';
import {
  ProductGridSkeleton,
  ProductDetailSkeleton,
  OrderDetailSkeleton,
  OrderListSkeleton,
  BannerSkeleton,
} from './Skeletons';

test('product grid skeleton mirrors the requested card count', () => {
  const { getByRole, container } = render(<ProductGridSkeleton count={4} />);
  expect(getByRole('status').getAttribute('aria-label')).toBe('Loading products');
  expect(container.querySelectorAll('.product-skeleton')).toHaveLength(4);
});

test('product and order skeletons expose accessible loading states', () => {
  const product = render(<ProductDetailSkeleton />).container.querySelector('[role="status"]');
  const order = render(<OrderDetailSkeleton />).container.querySelector('[role="status"]');
  const orders = render(<OrderListSkeleton />).container.querySelector('[role="status"]');
  expect(product.getAttribute('aria-label')).toBe('Loading product details');
  expect(order.getAttribute('aria-label')).toBe('Loading order details');
  expect(orders.getAttribute('aria-label')).toBe('Loading orders');
  expect(render(<BannerSkeleton />).container.querySelector('[role="status"]').getAttribute('aria-label')).toBe('Loading featured product');
});
