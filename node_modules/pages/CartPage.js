class CartPage {
  constructor(page) {
    this.page = page;
    this.title = page.locator('.title');
    this.cartItems = page.locator('.cart_item');
    this.checkoutButton = page.locator('#checkout');
  }

  async clickCheckout() {
    await this.checkoutButton.click();
  }
}

module.exports = CartPage;
