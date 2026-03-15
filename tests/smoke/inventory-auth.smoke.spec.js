const { test, expect } = require('@playwright/test');

test('@smoke authenticated user should open inventory page directly', async ({ page }) => {
  await page.goto('/inventory.html');
  await expect(page.locator('.title')).toHaveText(/Products/i);
});