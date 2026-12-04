import { test, expect } from '../../../utils/apiFixtures';
import { API_ENDPOINTS } from '../../../api/endpoints/endpoints';

test.describe('Products API Tests', () => {

  test('PROD-001: Verify all products can be retrieved successfully', async ({ apiClient }) => {

    const response = await apiClient.get(API_ENDPOINTS.products.all);

    expect(response.status()).toBe(200);

    expect(response.headers()['content-type']).toContain('application/json');

    const responseBody = await response.json();

    
    expect(responseBody.products).toBeInstanceOf(Array);
    expect(responseBody.products.length).toBeGreaterThan(0);

    expect(responseBody.total).toBeGreaterThanOrEqual(
      responseBody.products.length
    );

    const firstProduct = responseBody.products[0];

    expect(firstProduct.id).toEqual(expect.any(Number));
    expect(firstProduct.title).toEqual(expect.any(String));
    expect(firstProduct.price).toEqual(expect.any(Number));
    expect(firstProduct.category).toEqual(expect.any(String));

    console.log('Total Products:', responseBody.total);
    console.log('First Product:', firstProduct.title);
  });
 test('PROD-002: Verify products can be searched using a keyword', async ({ apiClient }) => {

    const response = await apiClient.get(
      `${API_ENDPOINTS.products.search}?q=phone`
    );

    expect(response.status()).toBe(200);

    expect(response.headers()['content-type']).toContain('application/json');

    const responseBody = await response.json();

    console.log(
      'Complete Search Response:',
      JSON.stringify(responseBody, null, 2)
    );

    expect(responseBody.products).toBeInstanceOf(Array);
    expect(responseBody.products.length).toBeGreaterThan(0);

    expect(responseBody.total).toBeGreaterThan(0);

    console.log('Search Results:', responseBody.products.length);
  });

test('PROD-003: Verify a single product can be retrieved by ID', async ({
  apiClient,
}) => {
  const response = await apiClient.get(
    API_ENDPOINTS.products.single(1)
  );

  expect(response.status()).toBe(200);
  expect(response.headers()['content-type']).toContain('application/json');

  const product = await response.json();

  expect(product.id).toBe(1);
  expect(product.title).toBeTruthy();
  expect(typeof product.price).toBe('number');
  expect(product.category).toBeTruthy();

  console.log('Product ID:', product.id);
  console.log('Product Title:', product.title);
  console.log('Product Price:', product.price);
});

test('PROD-004: Verify product search with no matching results', async ({ apiClient }) => {
  const response = await apiClient.get(
    `${API_ENDPOINTS.products.search}?q=nonexistentproduct`
  );

  expect(response.status()).toBe(200);
  expect(response.headers()['content-type'])
  .toContain('application/json');

  const responseBody = await response.json();

  expect(responseBody.products).toHaveLength(0);
})

test('PROD-005:Verify Product Response Structure', async ({ apiClient }) => {
    const response = await apiClient.get(
    API_ENDPOINTS.products.single(1)
  );

  expect(response.status()).toBe(200);
  expect(response.headers()['content-type']).toContain('application/json');
  
    const product = await response.json();
    expect(typeof product.id).toBe('number');
    expect(typeof product.title).toBe('string');
    expect(typeof product.description).toBe('string');
    expect(typeof product.category).toBe('string');
    expect(typeof product.price).toBe('number');
    expect(typeof product.availabilityStatus).toBe('string');
    
});
test('ROD-006: Verify product price is a positive number', async ({ apiClient }) => {
  const response = await apiClient.get(
    API_ENDPOINTS.products.single(1)
  );

    expect(response.status()).toBe(200);
    expect(response.headers()['content-type']).toContain('application/json');
    
      const product = await response.json();
      expect(product.price).toBeGreaterThan(0);

});
}); 