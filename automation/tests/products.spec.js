
import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { ProductsPage } from '../pages/ProductsPage';
import { users } from '../test-data/users';

test.describe('SauceDemo Products Tests', () => {
  let productsPage;

  test.beforeEach(async ({ page }) => {
    const loginPage = new LoginPage(page);
    productsPage = new ProductsPage(page);

    await loginPage.navigate();
    await loginPage.login(
      users.validUser.username,
      users.validUser.password
    );

    await expect(page).toHaveURL(/inventory.html/);
  });

  test('TC_PRODUCTS_01 - Verify all products are displayed', async () => {
    await expect(productsPage.pageTitle).toHaveText('Products');
    await expect(productsPage.productItems).toHaveCount(6);
  });

  test('TC_PRODUCTS_02 - Verify product names are displayed', async () => {
    const productNames = await productsPage.getProductNames();

    expect(productNames).toContain('Sauce Labs Backpack');
    expect(productNames).toContain('Sauce Labs Bike Light');
  });

  test('TC_PRODUCTS_03 - Add product to shopping cart', async ({ page }) => {
    await productsPage.addProductToCart('Sauce Labs Backpack');

    await expect(page.locator('.shopping_cart_badge')).toHaveText('1');
  });
});
