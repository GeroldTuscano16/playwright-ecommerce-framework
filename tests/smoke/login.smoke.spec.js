const { test, expect } = require('@playwright/test');

const LoginPage = require('../../pages/LoginPage');
const InventoryPage = require('../../pages/InventoryPage');
const data = require('../../fixtures/test-data');

test('@smoke login should work', async ({ page }) => {

  const loginPage = new LoginPage(page);
  const inventoryPage = new InventoryPage(page);

  await loginPage.goto();

  await loginPage.login(
    data.users.standard.username,
    data.users.standard.password
  );

  await expect(inventoryPage.title).toHaveText(/Products/i);
});
