const { test, expect } = require('@playwright/test');
const fs = require('fs');
const path = require('path');
const { installApiFixtures } = require('./support');

test('product recommendations exclude the current product and navigate to related details', async ({ page }) => {
  await installApiFixtures(page);
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/product/test-product', { waitUntil: 'domcontentloaded' });

  const section = page.getByRole('region', { name: 'Similar Products' });
  await expect(section.getByText('Similar Woven Basket')).toBeVisible();
  await expect(section.getByText('Similar Craft Tray')).toBeVisible();
  await expect(section.getByText('Handwoven Test Basket')).toHaveCount(0);
  const artifactDir = path.resolve(__dirname, 'artifacts', 'after');
  fs.mkdirSync(artifactDir, { recursive: true });
  await page.screenshot({ path: path.join(artifactDir, 'product-recommendations-mobile.png'), fullPage: true });

  await section.getByRole('link', { name: /Similar Woven Basket/ }).first().click();
  await expect(page).toHaveURL(/\/product\/related-product-1$/);
});

test('recommendation API failure leaves the main product detail usable', async ({ page }) => {
  await installApiFixtures(page);
  await page.route('**/api/products/test-product/related', (route) =>
    route.fulfill({ status: 503, contentType: 'application/json', body: '{}' })
  );
  await page.goto('/product/test-product', { waitUntil: 'domcontentloaded' });

  await expect(page.getByText('Handwoven Test Basket').first()).toBeVisible();
  await expect(page.getByRole('button', { name: /Add To Cart/i })).toBeEnabled();
});

test('an empty recommendation response leaves the page layout and main product intact', async ({ page }) => {
  await installApiFixtures(page);
  await page.route('**/api/products/test-product/related', (route) =>
    route.fulfill({ status: 200, contentType: 'application/json', body: '[]' })
  );
  await page.goto('/product/test-product', { waitUntil: 'domcontentloaded' });

  await expect(page.getByText('Handwoven Test Basket').first()).toBeVisible();
  await expect(page.getByRole('button', { name: /Add To Cart/i })).toBeEnabled();
  await expect(page.getByRole('heading', { name: 'Similar Products' })).toBeVisible();
  await expect(page.locator('.similar-products-section .product_card')).toHaveCount(0);
});
