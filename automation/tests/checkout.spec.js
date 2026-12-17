
import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { ProductsPage } from '../pages/ProductsPage';
import { CartPage } from '../pages/CartPage';
import { CheckoutPage } from '../pages/CheckoutPage';
import { users } from '../test-data/users';

test.describe('SauceDemo Checkout Tests', () => {
  let checkoutPage;

  test.beforeEach(async ({ page }) => {
    const loginPage = new LoginPage(page);
    const productsPage = new ProductsPage(page);
    const cartPage = new CartPage(page);
    checkoutPage = new CheckoutPage(page);

    await loginPage.navigate();
    await loginPage.login(
      users.validUser.username,
      users.validUser.password
    );

    await productsPage.addProductToCart('Sauce Labs Backpack');
    await productsPage.addProductToCart('Sauce Labs Bike Light');
    await productsPage.openCart();
    await cartPage.proceedToCheckout();
  });

  test('TC_CHECKOUT_01 - Validate empty First Name', async () => {
    await checkoutPage.enterCustomerInformation('', 'Giri', '56613');
    await checkoutPage.continueCheckout();

    await expect(checkoutPage.errorMessage)
      .toContainText('First Name is required');
  });

  test('TC_CHECKOUT_02 - Validate empty Last Name', async () => {
    await checkoutPage.enterCustomerInformation('Asmita', '', '56613');
    await checkoutPage.continueCheckout();

    await expect(checkoutPage.errorMessage)
      .toContainText('Last Name is required');
  });

  test('TC_CHECKOUT_03 - Validate empty Postal Code', async () => {
    await checkoutPage.enterCustomerInformation('Asmita', 'Giri', '');
    await checkoutPage.continueCheckout();

    await expect(checkoutPage.errorMessage)
      .toContainText('Postal Code is required');
  });

  test('TC_CHECKOUT_04 - Complete successful order', async ({ page }) => {
    await checkoutPage.enterCustomerInformation(
      'Asmita',
      'Giri',
      '56613'
    );

    await checkoutPage.continueCheckout();

    await expect(page).toHaveURL(/checkout-step-two.html/);
    await expect(checkoutPage.summaryItems).toHaveCount(2);
    await expect(checkoutPage.summaryTotal).toHaveText('Total: $43.18');

    await checkoutPage.finishOrder();

    await expect(page).toHaveURL(/checkout-complete.html/);
    await expect(checkoutPage.completeHeader)
      .toHaveText('Thank you for your order!');
  });
});
