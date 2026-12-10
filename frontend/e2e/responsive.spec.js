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
