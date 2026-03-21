class InventoryPage {
  constructor(page) {
    this.page = page;
    this.title = page.locator('.title');
    this.cartIcon = page.locator('.shopping_cart_link');
    this.cartBadge = page.locator('.shopping_cart_badge');
    this.firstAddToCartButton = page.locator('.inventory_item button').first();
  }

  async addFirstProductToCart() {
    await this.firstAddToCartButton.click();
  }

  async openCart() {
    await this.cartIcon.click();
  }
}

module.exports = InventoryPage;
