const { test, expect } = require('@playwright/test');
const fs = require('fs');
const path = require('path');
const { installApiFixtures, setLocalSession } = require('./support');

test('mobile navbar supports keyboard, outside click, link selection, and resize', async ({ page }) => {
  await installApiFixtures(page);
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/', { waitUntil: 'domcontentloaded' });
  await setLocalSession(page, 'buyer');
  await page.reload({ waitUntil: 'domcontentloaded' });

  const toggle = page.locator('.navbar-toggler');
  await expect(toggle).toBeVisible();
  await expect(toggle).toHaveAttribute('aria-expanded', 'false');
  await toggle.focus();
  await page.keyboard.press('Enter');
  await expect(toggle).toHaveAttribute('aria-expanded', 'true');
  await expect(page.getByRole('link', { name: /Blog/i })).toBeVisible();

  await page.keyboard.press('Escape');
  await expect(toggle).toHaveAttribute('aria-expanded', 'false');
  await expect(toggle).toBeFocused();

  await toggle.click();
  await expect(toggle).toHaveAttribute('aria-expanded', 'true');
  await page.locator('main').click({ position: { x: 5, y: 5 } });
  await expect(toggle).toHaveAttribute('aria-expanded', 'false');

  await toggle.click();
  await page.getByRole('link', { name: /Blog/i }).click();
  await expect(page).toHaveURL(/\/blog$/);
  await expect(toggle).toHaveAttribute('aria-expanded', 'false');

  await page.setViewportSize({ width: 1280, height: 800 });
  await expect(toggle).toBeHidden();
  await expect(page.getByRole('link', { name: /Blog/i })).toBeVisible();
  await page.setViewportSize({ width: 390, height: 844 });
  await expect(toggle).toBeVisible();
  await expect(toggle).toHaveAttribute('aria-expanded', 'false');

  await page.setViewportSize({ width: 320, height: 720 });
  await expect(toggle).toBeVisible();
  await toggle.click();
  await expect(toggle).toHaveAttribute('aria-expanded', 'true');
  await expect(page.getByRole('link', { name: /Blog/i })).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(toggle).toHaveAttribute('aria-expanded', 'false');
  const pageWidth = await page.evaluate(() => document.documentElement.scrollWidth);
  expect(pageWidth).toBeLessThanOrEqual(320);
});

test('desktop navigation stays expanded and role links remain access controlled', async ({ page }) => {
  await installApiFixtures(page);
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('/', { waitUntil: 'domcontentloaded' });
  await setLocalSession(page, 'buyer');
  await page.reload({ waitUntil: 'domcontentloaded' });

  await expect(page.locator('.navbar-toggler')).toBeHidden();
  await expect(page.getByRole('link', { name: /Blog/i })).toBeVisible();
  await expect(page.getByText('Admin', { exact: true })).toHaveCount(0);
  await expect(page.getByText('Seller', { exact: true })).toHaveCount(0);

  await setLocalSession(page, 'admin');
  await page.reload({ waitUntil: 'domcontentloaded' });
  await page.setViewportSize({ width: 1280, height: 800 });
  await expect(page.getByText('Admin', { exact: true })).toBeVisible();
  await expect(page.getByText('Seller', { exact: true })).toBeVisible();
  const documentWidth = await page.evaluate(() => document.documentElement.scrollWidth);
  expect(documentWidth).toBeLessThanOrEqual(1280);
});

test('mobile search expands outside the hamburger and submits the existing search route', async ({ page }) => {
  await installApiFixtures(page);
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/', { waitUntil: 'domcontentloaded' });

  const searchToggle = page.getByRole('button', { name: 'Open product search' });
  const searchForm = page.locator('#mobile-product-search');
  const menuToggle = page.locator('.navbar-toggler');
  await expect(searchForm).toBeHidden();
  await searchToggle.click();
  await expect(searchForm).toBeVisible();
  const artifactDir = path.resolve(__dirname, 'artifacts', 'after');
  fs.mkdirSync(artifactDir, { recursive: true });
  await page.screenshot({ path: path.join(artifactDir, 'mobile-search-expanded.png') });
  await searchForm.getByRole('textbox', { name: 'Search products' }).fill('woven basket');

  await menuToggle.click();
  await expect(page.getByRole('link', { name: /Blog/i })).toBeVisible();
  await expect(searchForm).toBeVisible();
  await page.screenshot({ path: path.join(artifactDir, 'mobile-menu-and-search.png') });

  await searchForm.getByRole('button', { name: 'Search' }).click();
  await expect(page).toHaveURL(/\/search\/woven%20basket$/);
  await expect(searchForm).toBeHidden();
  await expect(page.locator('.navbar-toggler')).toHaveAttribute('aria-expanded', 'true');
});

test('seller and administrator navigation keep their existing role visibility', async ({ page }) => {
  await installApiFixtures(page);
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/', { waitUntil: 'domcontentloaded' });

  await setLocalSession(page, 'seller');
  await page.reload({ waitUntil: 'domcontentloaded' });
  await page.locator('.navbar-toggler').click();
  await expect(page.getByText('Seller', { exact: true })).toBeVisible();
  await expect(page.getByText('Admin', { exact: true })).toHaveCount(0);

  await setLocalSession(page, 'admin');
  await page.reload({ waitUntil: 'domcontentloaded' });
  await page.locator('.navbar-toggler').click();
  await expect(page.getByText('Seller', { exact: true })).toBeVisible();
  await expect(page.getByText('Admin', { exact: true })).toBeVisible();
});
