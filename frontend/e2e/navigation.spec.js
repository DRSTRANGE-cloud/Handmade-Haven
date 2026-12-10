const { test, expect } = require('@playwright/test');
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
});
