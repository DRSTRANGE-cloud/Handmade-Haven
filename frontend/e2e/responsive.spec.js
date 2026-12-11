const { test, expect } = require('@playwright/test');
const { viewports, routes, installApiFixtures, openRoute } = require('./support');
const auditViewports = viewports.filter((viewport) => ['mobile-320', 'tablet-768', 'desktop-site-980', 'desktop-1440'].includes(viewport.name));

test('all routes keep the shell visible and avoid page-level horizontal overflow at requested widths', async ({ page }) => {
  test.setTimeout(300000);
  await installApiFixtures(page);
  await page.goto('/', { waitUntil: 'domcontentloaded' });

  for (const viewport of auditViewports) {
    await page.setViewportSize({ width: viewport.width, height: viewport.height });
    for (const route of routes) {
      await openRoute(page, route);
      const layout = await page.evaluate(() => ({
        scrollWidth: document.documentElement.scrollWidth,
        clientWidth: document.documentElement.clientWidth,
        headerHeight: document.querySelector('header')?.getBoundingClientRect().height,
      }));
      expect(layout.scrollWidth, `${route.path} overflows at ${viewport.width}px`).toBeLessThanOrEqual(layout.clientWidth + 1);
      expect(layout.headerHeight, `${route.path} has no visible header at ${viewport.width}px`).toBeGreaterThan(0);
    }
  }
});

test('search, hamburger and product image frames remain aligned at all requested widths', async ({ page }) => {
  await installApiFixtures(page);
  await page.goto('/search/handmade', { waitUntil: 'domcontentloaded' });
  const toggle = page.locator('.navbar-toggler');
  const searchToggle = page.locator('.header-search-toggle');
  const searchForm = page.locator('#mobile-product-search');

  for (const viewport of viewports.filter(({ width }) => width <= 1440)) {
    await page.setViewportSize({ width: viewport.width, height: viewport.height });
    await page.locator('.product_card').first().waitFor({ state: 'visible' });
    const desktop = viewport.width >= 1200;
    if (desktop) {
      await expect(toggle).toBeHidden();
      await expect(searchToggle).toBeHidden();
      await expect(searchForm).toBeVisible();
    } else {
      await expect(toggle).toBeVisible();
      await expect(searchToggle).toBeVisible();
      await expect(searchForm).toBeHidden();
      const headerRow = await page.evaluate(() => {
        const selectors = ['.navbar-brand', '.header-search-toggle', '.navbar-toggler']
        return selectors.map((selector) => {
          const rect = document.querySelector(selector).getBoundingClientRect()
          return rect.top + rect.height / 2
        })
      })
      expect(Math.max(...headerRow) - Math.min(...headerRow)).toBeLessThanOrEqual(2)
      await searchToggle.click();
      await expect(searchForm).toBeVisible();
      await toggle.click();
      await expect(page.getByRole('link', { name: /Blog/i })).toBeVisible();
      await expect(searchForm).toBeVisible();
      await searchToggle.click();
      await expect(searchForm).toBeHidden();
      await expect(toggle).toHaveAttribute('aria-expanded', 'true');
      await page.keyboard.press('Escape');
      await expect(toggle).toHaveAttribute('aria-expanded', 'false');
    }

    const layout = await page.evaluate(() => {
      const frame = document.querySelector('.product-image-container')
      const image = frame?.querySelector('img')
      const rect = frame?.getBoundingClientRect()
      return {
        scrollWidth: document.documentElement.scrollWidth,
        clientWidth: document.documentElement.clientWidth,
        frameRatio: rect ? rect.width / rect.height : 0,
        objectFit: image ? getComputedStyle(image).objectFit : '',
      }
    })
    expect(layout.scrollWidth, `page overflow at ${viewport.width}px`).toBeLessThanOrEqual(layout.clientWidth + 1)
    expect(layout.frameRatio, `product frame ratio at ${viewport.width}px`).toBeCloseTo(4 / 3, 1)
    expect(layout.objectFit).toBe('contain')
  }
});
