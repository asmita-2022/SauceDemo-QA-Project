
import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { ProductsPage } from '../pages/ProductsPage';
import { CartPage } from '../pages/CartPage';
import { users } from '../test-data/users';

test.describe('SauceDemo Shopping Cart Tests', () => {
  let cartPage;

  test.beforeEach(async ({ page }) => {
    const loginPage = new LoginPage(page);
    const productsPage = new ProductsPage(page);
    cartPage = new CartPage(page);

    await loginPage.navigate();
    await loginPage.login(
      users.validUser.username,
      users.validUser.password
    );

    await productsPage.addProductToCart('Sauce Labs Backpack');
    await productsPage.addProductToCart('Sauce Labs Bike Light');
    await productsPage.openCart();

    await expect(cartPage.cartTitle).toHaveText('Your Cart');
  });

  test('TC_CART_01 - Verify products in shopping cart', async () => {
    await expect(cartPage.cartItems).toHaveCount(2);

    const names = await cartPage.getCartItemNames();

    expect(names).toContain('Sauce Labs Backpack');
    expect(names).toContain('Sauce Labs Bike Light');
  });

  test('TC_CART_02 - Remove product from shopping cart', async () => {
    await cartPage.removeProduct('Sauce Labs Backpack');

    await expect(cartPage.cartItems).toHaveCount(1);

    const names = await cartPage.getCartItemNames();
    expect(names).toContain('Sauce Labs Bike Light');
    expect(names).not.toContain('Sauce Labs Backpack');
  });

  test('TC_CART_03 - Continue shopping from cart', async ({ page }) => {
    await cartPage.continueShopping();

    await expect(page).toHaveURL(/inventory.html/);
    await expect(page.locator('.title')).toHaveText('Products');
  });

  test('TC_CART_04 - Proceed to checkout from cart', async ({ page }) => {
    await cartPage.proceedToCheckout();

    await expect(page).toHaveURL(/checkout-step-one.html/);
    await expect(page.locator('.title')).toHaveText('Checkout: Your Information');
  });
});
