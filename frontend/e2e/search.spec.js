const { test, expect } = require('@playwright/test');
const { installApiFixtures, products } = require('./support');

test('search supports multiple, single and empty results without losing cart actions', async ({ page }) => {
  await installApiFixtures(page);
  await page.route('**/api/products?*', (route) => {
    const keyword = new URL(route.request().url()).searchParams.get('keyword');
    const results = keyword === 'none' ? [] : keyword === 'one' ? [products[0]] : products;
    return route.fulfill({
      contentType: 'application/json',
      body: JSON.stringify({ products: results, page: 1, pages: 1 }),
    });
  });

  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/', { waitUntil: 'domcontentloaded' });
  await page.getByRole('button', { name: 'Open product search' }).click();
  const searchInput = page.getByRole('textbox', { name: 'Search products' });

  await searchInput.fill('woven');
  await searchInput.press('Enter');
  await expect(page).toHaveURL(/\/search\/woven$/);
  await expect(page.locator('.product_card')).toHaveCount(2);
  await expect(page.getByRole('button', { name: /Add To Cart/i }).first()).toBeEnabled();

  await page.getByRole('button', { name: 'Open product search' }).click();
  await page.getByRole('textbox', { name: 'Search products' }).fill('one');
  await page.getByRole('textbox', { name: 'Search products' }).press('Enter');
  await expect(page.locator('.product_card')).toHaveCount(1);

  await page.getByRole('button', { name: 'Open product search' }).click();
  await page.getByRole('textbox', { name: 'Search products' }).fill('none');
  await page.getByRole('textbox', { name: 'Search products' }).press('Enter');
  await expect(page.locator('.product_card')).toHaveCount(0);
  await expect(page.getByText(/No products found/i)).toBeVisible();
});
