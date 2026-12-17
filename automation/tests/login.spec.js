
import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { users } from '../test-data/users';

test.describe('SauceDemo Login Tests', () => {
  let loginPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    await loginPage.navigate();
  });

  test('TC_LOGIN_01 - Login with valid credentials', async ({ page }) => {
    await loginPage.login(
      users.validUser.username,
      users.validUser.password
    );

    await expect(page).toHaveURL(/inventory.html/);
    await expect(page.locator('.title')).toHaveText('Products');
  });

  test('TC_LOGIN_02 - Login with invalid credentials', async () => {
    await loginPage.login(
      users.invalidUser.username,
      users.invalidUser.password
    );

    await expect(loginPage.errorMessage).toContainText(
      'Username and password do not match any user in this service'
    );
  });

  test('TC_LOGIN_03 - Login with empty credentials', async () => {
    await loginPage.login(
      users.emptyUser.username,
      users.emptyUser.password
    );

    await expect(loginPage.errorMessage).toContainText(
      'Username is required'
    );
  });
});
