const { test } = require('@playwright/test');
const LoginPage = require('../../pages/LoginPage');
const data = require('../../fixtures/test-data');

test('authenticate and save session', async ({ page }) => {
  const loginPage = new LoginPage(page);

  await loginPage.goto();
  await loginPage.login(
    data.users.standard.username,
    data.users.standard.password
  );

  await page.context().storageState({ path: 'storage/auth.json' });
});