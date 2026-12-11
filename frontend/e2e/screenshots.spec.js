const fs = require('fs');
const path = require('path');
const { test } = require('@playwright/test');
const { viewports, routes, installApiFixtures, openRoute } = require('./support');

const screenshotSet = process.env.SCREENSHOT_SET === 'after' ? 'after' : 'baseline';
const artifactDir = path.resolve(__dirname, 'artifacts', screenshotSet);

test('captures route screenshots and responsive layout metrics using synthetic fixtures', async ({ page }) => {
  test.setTimeout(600000);
  fs.mkdirSync(artifactDir, { recursive: true });
  const mutatingRequests = [];
  const metrics = [];

  await installApiFixtures(page, mutatingRequests);
  await page.goto('/', { waitUntil: 'domcontentloaded' });

  for (const viewport of viewports) {
    await page.setViewportSize({ width: viewport.width, height: viewport.height });

    for (const route of routes) {
      await openRoute(page, route);

      await page.waitForFunction(() => Array.from(document.images).every((image) => {
        const rect = image.getBoundingClientRect();
        return (rect.width === 0 || rect.top >= window.innerHeight || (image.complete && image.naturalWidth > 0));
      }), null, { timeout: 10000 }).catch(() => {});

      await page.evaluate(() => window.scrollTo({ top: 0, left: 0, behavior: 'instant' }));

      const layout = await page.evaluate(() => ({
        width: window.innerWidth,
        documentWidth: document.documentElement.scrollWidth,
        clientWidth: document.documentElement.clientWidth,
        headerVisible: (() => {
          const rect = document.querySelector('header')?.getBoundingClientRect();
          return Boolean(rect && rect.bottom > 0 && rect.top < window.innerHeight);
        })(),
        visibleBrokenImages: Array.from(document.images).filter((image) => {
          const rect = image.getBoundingClientRect();
          return rect.width > 0 && rect.top < window.innerHeight && (!image.complete || image.naturalWidth === 0);
        }).map((image) => image.alt || image.src),
      }));
      const entry = { route: route.name, viewport: viewport.name, ...layout };
      metrics.push(entry);

      const screenshotPath = path.join(artifactDir, `${route.name}__${viewport.name}.png`);
      await page.screenshot({ path: screenshotPath, fullPage: false, animations: 'disabled' });

      if (route.fullPage && ['mobile-390', 'tablet-1024', 'desktop-1440'].includes(viewport.name)) {
        await page.evaluate(async () => {
          for (let y = 0; y < document.body.scrollHeight; y += window.innerHeight) {
            window.scrollTo(0, y);
            await new Promise((resolve) => requestAnimationFrame(resolve));
          }
          window.scrollTo(0, 0);
        });
        await page.screenshot({
          path: path.join(artifactDir, `home-full__${viewport.name}.png`),
          fullPage: true,
          animations: 'disabled',
        });
      }
    }
  }

  fs.writeFileSync(path.join(artifactDir, 'layout-metrics.json'), JSON.stringify(metrics, null, 2));
  fs.writeFileSync(path.join(artifactDir, 'blocked-mutations.json'), JSON.stringify(mutatingRequests, null, 2));

  if (screenshotSet === 'after') {
    const overflows = metrics.filter((entry) => entry.documentWidth > entry.clientWidth + 1);
    const brokenImages = metrics.filter((entry) => entry.visibleBrokenImages.length > 0);
    test.expect(overflows, `unexpected horizontal overflow: ${JSON.stringify(overflows)}`).toEqual([]);
    test.expect(brokenImages, `broken visible images: ${JSON.stringify(brokenImages)}`).toEqual([]);
    test.expect(mutatingRequests).toEqual([]);
  }
});
