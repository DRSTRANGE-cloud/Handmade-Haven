const { test, expect } = require('@playwright/test');
const { installApiFixtures } = require('./support');

test('chatbot animations respect reduced-motion preferences', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await installApiFixtures(page);
  await page.goto('/', { waitUntil: 'domcontentloaded' });

  const launcher = page.getByRole('button', { name: 'Open chat assistant' });
  const launcherMotion = await launcher.evaluate((element) => getComputedStyle(element).animationName);
  expect(launcherMotion).toBe('none');

  await launcher.click();
  const panel = page.getByRole('dialog', { name: 'Haven Assistant' });
  const panelMotion = await panel.evaluate((element) => getComputedStyle(element).animationName);
  expect(panelMotion).toBe('none');
});
