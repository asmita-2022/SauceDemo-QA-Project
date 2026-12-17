
import { test, expect, request } from '@playwright/test';

const API_URL = 'https://reqres.in';
const API_ENDPOINT = '/api/collections/products/records';

async function verifyReqResAPI() {
  expect(process.env.REQRES_API_KEY).toBeTruthy();

  const apiContext = await request.newContext({
    baseURL: API_URL,
    extraHTTPHeaders: {
      'x-api-key': process.env.REQRES_API_KEY,
      'X-Reqres-Env': 'prod'
    }
  });

  try {
    const response = await apiContext.get(API_ENDPOINT);

    expect(response.status()).toBe(200);

    const responseBody = await response.json();

    expect(Array.isArray(responseBody.data)).toBeTruthy();
    expect(responseBody.data.length).toBeGreaterThan(0);

    console.log('API Testing: Passed');

  } finally {
    await apiContext.dispose();
  }
}


// HYBRID TEST CASE 01 - Valid Login

test('HYBRID_TC_01 - Verify API and UI Workflow', async ({ page }) => {

  // STEP 1: API Testing
  await verifyReqResAPI();

  // STEP 2: UI Testing
  await page.goto('https://www.saucedemo.com/');

  await page.locator('#user-name').fill('standard_user');
  await page.locator('#password').fill('secret_sauce');
  await page.locator('#login-button').click();

  await expect(page).toHaveURL(/inventory\.html/);

  await expect(page.locator('.inventory_list')).toBeVisible();
  await expect(page.locator('.inventory_item')).toHaveCount(6);

  console.log('UI Testing: Passed');

});


// HYBRID TEST CASE 02 - Locked-Out User

test('HYBRID_TC_02 - Verify API and Locked-Out User Login', async ({ page }) => {

  // STEP 1: API Testing
  await verifyReqResAPI();

  // STEP 2: Negative UI Testing
  await page.goto('https://www.saucedemo.com/');

  await page.locator('#user-name').fill('locked_out_user');
  await page.locator('#password').fill('secret_sauce');
  await page.locator('#login-button').click();

  const errorMessage = page.locator('[data-test="error"]');

  await expect(errorMessage).toBeVisible();
  await expect(errorMessage).toContainText('locked out');

  console.log('UI Negative Testing: Passed');

});
