const { test, expect } = require('@playwright/test');

const LoginPage = require('../../pages/LoginPage');
const InventoryPage = require('../../pages/InventoryPage');
const CartPage = require('../../pages/CartPage');
const data = require('../../fixtures/test-data');

test('@smoke add product to cart should work', async ({ page }) => {
  const loginPage = new LoginPage(page);
  const inventoryPage = new InventoryPage(page);
  const cartPage = new CartPage(page);

  await loginPage.goto();
  await loginPage.login(
    data.users.standard.username,
    data.users.standard.password
  );

  await expect(inventoryPage.title).toHaveText(/Products/i);

  await inventoryPage.addFirstProductToCart();
  await expect(inventoryPage.cartBadge).toHaveText('1');

  await inventoryPage.openCart();
  await expect(cartPage.title).toHaveText(/Your Cart/i);
  await expect(cartPage.cartItems).toHaveCount(1);
});
