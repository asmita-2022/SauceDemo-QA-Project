
export class ProductsPage {
  constructor(page) {
    this.page = page;

    // Locators
    this.pageTitle = page.locator('.title');
    this.productItems = page.locator('.inventory_item');
    this.productNames = page.locator('.inventory_item_name');
    this.cartIcon = page.locator('.shopping_cart_link');
  }

  // Page Actions
  async getProductCount() {
    return await this.productItems.count();
  }

 async getProductNames() {
  await this.productNames.first().waitFor({
    state: 'visible',
    timeout: 10000
  });

  return await this.productNames.allTextContents();
}

  async addProductToCart(productName) {
    const product = this.productItems.filter({
      has: this.page.getByText(productName, { exact: true })
    });

    await product.getByRole('button', {
      name: 'Add to cart'
    }).click();
  }

  async openCart() {
    await this.cartIcon.click();
  }
}
