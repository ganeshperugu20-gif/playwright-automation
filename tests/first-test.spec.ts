import { test, expect } from '@playwright/test';

test('My first Playwright test', async ({ page }) => {
  await page.goto('https://google.com');

  const title = await page.title();
  console.log(title);

  await expect(page).toHaveTitle(/Google/);
  
  await page.screenshot({ path: 'google-page.png' });
  await page.waitForTimeout(3000);
});