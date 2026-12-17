
import { test, expect, request } from '@playwright/test';

const BASE_URL = 'https://reqres.in';
const API_ENDPOINT = '/api/collections/products/records';

async function createApiContext(apiKey = process.env.REQRES_API_KEY) {
  const headers = {
    'X-Reqres-Env': 'prod'
  };

  if (apiKey) {
    headers['x-api-key'] = apiKey;
  }

  return await request.newContext({
    baseURL: BASE_URL,
    extraHTTPHeaders: headers
  });
}

test.describe('ReqRes API Automation Tests', () => {

  test('API_TC_01 - Verify List Products API', async () => {

    expect(process.env.REQRES_API_KEY).toBeTruthy();

    const apiContext = await createApiContext();

    try {
      const response = await apiContext.get(API_ENDPOINT);

      expect(response.status()).toBe(200);
      expect(response.headers()['content-type'])
        .toContain('application/json');

      const responseBody = await response.json();

      expect(Array.isArray(responseBody.data)).toBeTruthy();
      expect(responseBody.data.length).toBeGreaterThan(0);

      for (const product of responseBody.data) {
        expect(product.id).toBeTruthy();
        expect(product.data).toBeDefined();
      }

      expect(responseBody.meta).toBeDefined();
      expect(responseBody.meta.page).toBeDefined();
      expect(responseBody.meta.limit).toBeDefined();

    } finally {
      await apiContext.dispose();
    }
  });


  test('API_TC_02 - Verify Invalid API Key', async () => {

    const apiContext = await createApiContext('invalid_test_key_123');

    try {
      const response = await apiContext.get(API_ENDPOINT);

      expect(response.status()).toBe(403);

      const responseBody = await response.json();

      expect(responseBody.error).toBe('invalid_api_key');

    } finally {
      await apiContext.dispose();
    }
  });


  test('API_TC_03 - Verify Missing API Key', async () => {

    const apiContext = await createApiContext(null);

    try {
      const response = await apiContext.get(API_ENDPOINT);

      expect(response.status()).toBe(401);

      const responseBody = await response.json();

      expect(responseBody.error).toBe('missing_api_key');

    } finally {
      await apiContext.dispose();
    }
  });


  test('API_TC_04 - Verify Response Content Type', async () => {

    expect(process.env.REQRES_API_KEY).toBeTruthy();

    const apiContext = await createApiContext();

    try {
      const response = await apiContext.get(API_ENDPOINT);

      expect(response.status()).toBe(200);

      const contentType = response.headers()['content-type'];

      expect(contentType).toContain('application/json');

    } finally {
      await apiContext.dispose();
    }
  });


  test('API_TC_05 - Verify Product Response Structure', async () => {

    expect(process.env.REQRES_API_KEY).toBeTruthy();

    const apiContext = await createApiContext();

    try {
      const response = await apiContext.get(API_ENDPOINT);

      expect(response.status()).toBe(200);

      const responseBody = await response.json();

      expect(Array.isArray(responseBody.data)).toBeTruthy();
      expect(responseBody.data.length).toBeGreaterThan(0);

      for (const product of responseBody.data) {
        expect(product).toHaveProperty('id');
        expect(product).toHaveProperty('data');
        expect(product).toHaveProperty('created_at');
        expect(product).toHaveProperty('updated_at');
      }

    } finally {
      await apiContext.dispose();
    }
  });


  test('API_TC_06 - Verify Pagination Information', async () => {

    expect(process.env.REQRES_API_KEY).toBeTruthy();

    const apiContext = await createApiContext();

    try {
      const response = await apiContext.get(API_ENDPOINT);

      expect(response.status()).toBe(200);

      const responseBody = await response.json();
      const pagination = responseBody.meta;

      expect(pagination).toBeDefined();
      expect(pagination.page).toBeGreaterThan(0);
      expect(pagination.limit).toBeGreaterThan(0);
      expect(pagination.total).toBeGreaterThan(0);
      expect(pagination.pages).toBeGreaterThan(0);

      expect(pagination.page).toBeLessThanOrEqual(pagination.pages);
      expect(pagination.pages).toBe(
        Math.ceil(pagination.total / pagination.limit)
      );

      expect(responseBody.data.length).toBeLessThanOrEqual(
        pagination.limit
      );

    } finally {
      await apiContext.dispose();
    }
  });


  test('API_TC_07 - Verify Empty Product Data Handling', async () => {

    expect(process.env.REQRES_API_KEY).toBeTruthy();

    const apiContext = await createApiContext();

    try {
      const response = await apiContext.get(API_ENDPOINT);

      expect(response.status()).toBe(200);

      const responseBody = await response.json();

      expect(Array.isArray(responseBody.data)).toBeTruthy();

      const emptyProducts = responseBody.data.filter(
        product =>
          product.data !== null &&
          typeof product.data === 'object' &&
          !Array.isArray(product.data) &&
          Object.keys(product.data).length === 0
      );

      expect(emptyProducts.length).toBeGreaterThan(0);

    } finally {
      await apiContext.dispose();
    }
  });


  test('API_TC_09 - Verify Product Records Have Unique IDs', async () => {

    expect(process.env.REQRES_API_KEY).toBeTruthy();

    const apiContext = await createApiContext();

    try {
      const response = await apiContext.get(API_ENDPOINT);

      expect(response.status()).toBe(200);

      const responseBody = await response.json();

      expect(Array.isArray(responseBody.data)).toBeTruthy();
      expect(responseBody.data.length).toBeGreaterThan(0);

      const productIds = responseBody.data.map(product => product.id);

      expect(
        productIds.every(id => id !== undefined && id !== null && id !== '')
      ).toBeTruthy();

      const uniqueIds = new Set(productIds);

      expect(uniqueIds.size).toBe(productIds.length);

    } finally {
      await apiContext.dispose();
    }
  });

});
