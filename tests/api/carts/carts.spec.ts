import { test, expect } from '../../../utils/apiFixtures';
import { API_ENDPOINTS } from '../../../api/endpoints/endpoints';

test('CART-001: Verify all carts can be retrieved', async ({ apiClient }) => {
  const response = await apiClient.get(API_ENDPOINTS.carts.all);

  expect(response.status()).toBe(200);
  expect(response.headers()['content-type']).toContain('application/json');

  const responseBody = await response.json();

  expect(responseBody.carts).toBeInstanceOf(Array);
  expect(responseBody.carts.length).toBeGreaterThan(0);
  expect(responseBody.total).toBeGreaterThan(0);

  console.log('Total carts:', responseBody.total);
  console.log('Carts returned:', responseBody.carts.length);
});

test('CART-002: Verify cart details can be retrieved by valid ID', async ({ apiClient }) => {
  const cartId = 1;

  const response = await apiClient.get(
    API_ENDPOINTS.carts.single(cartId)
  );

  expect(response.status()).toBe(200);
  expect(response.headers()['content-type']).toContain('application/json');

  const cart = await response.json();

  expect(cart.id).toBe(cartId);
  expect(cart.products).toBeInstanceOf(Array);
  expect(cart.products.length).toBeGreaterThan(0);
  expect(cart.total).toBeGreaterThan(0);
  expect(cart.totalProducts).toBeGreaterThan(0);
});


test('CART-003: Verify cart response structure and data types', async ({ apiClient }) => {
  const response = await apiClient.get(
    API_ENDPOINTS.carts.single(1)
  );

  expect(response.status()).toBe(200);
  expect(response.headers()['content-type']).toContain('application/json');

  const cart = await response.json();

  expect(typeof cart.id).toBe('number');
  expect(typeof cart.userId).toBe('number');
  expect(typeof cart.total).toBe('number');
  expect(typeof cart.discountedTotal).toBe('number');
  expect(typeof cart.totalProducts).toBe('number');
  expect(typeof cart.totalQuantity).toBe('number');

  expect(cart.products).toBeInstanceOf(Array);
});

test('CART-004: Verify a new cart can be created successfully', async ({ apiClient }) => {
  const newCart = {
    userId: 1,
    products: [
      {
        id: 1,
        quantity: 2,
      },
    ],
  };

  const response = await apiClient.post(
    API_ENDPOINTS.carts.add,
    newCart
  );

  expect(response.status()).toBe(201);
  expect(response.headers()['content-type']).toContain('application/json');

  const responseBody = await response.json();

  expect(responseBody.userId).toBe(newCart.userId);
  expect(responseBody.products).toBeInstanceOf(Array);
  expect(responseBody.products.length).toBeGreaterThan(0);
  expect(responseBody.products[0].id).toBe(1);
  expect(responseBody.products[0].quantity).toBe(2);

  console.log('Created cart ID:', responseBody.id);
});

test('CART-005: Verify an existing cart can be updated successfully', async ({ apiClient }) => {
  const cartId = 1;

  const updatedCart = {
    merge: false,
    products: [
      {
        id: 1,
        quantity: 5,
      },
    ],
  };

  const response = await apiClient.put(
    API_ENDPOINTS.carts.update(cartId),
    updatedCart
  );

  expect(response.status()).toBe(200);
  expect(response.headers()['content-type']).toContain('application/json');

  const responseBody = await response.json();

  expect(responseBody.id).toBe(cartId);
  expect(responseBody.products).toBeInstanceOf(Array);
  expect(responseBody.products.length).toBeGreaterThan(0);
  expect(responseBody.products[0].id).toBe(1);
  expect(responseBody.products[0].quantity).toBe(5);
});