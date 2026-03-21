const { test, expect } = require('@playwright/test');

const LoginPage = require('../../../pages/LoginPage');
const InventoryPage = require('../../../pages/InventoryPage');
const CartPage = require('../../../pages/CartPage');
const CheckoutPage = require('../../../pages/CheckoutPage');
const data = require('../../../fixtures/test-data');

test('@regression user should complete checkout successfully', async ({ page }) => {
  const loginPage = new LoginPage(page);
  const inventoryPage = new InventoryPage(page);
  const cartPage = new CartPage(page);
  const checkoutPage = new CheckoutPage(page);

  await loginPage.goto();
  await loginPage.login(
    data.users.standard.username,
    data.users.standard.password
  );

  await inventoryPage.addFirstProductToCart();
  await inventoryPage.openCart();

  await expect(cartPage.title).toHaveText(/Your Cart/i);
  await expect(cartPage.cartItems).toHaveCount(1);

  await cartPage.clickCheckout();

  await checkoutPage.fillCheckoutInfo(
    data.checkout.firstName,
    data.checkout.lastName,
    data.checkout.zip
  );

  await checkoutPage.finishCheckout();

  await expect(checkoutPage.completeHeader).toHaveText(/Thank you for your order!/i);
});
