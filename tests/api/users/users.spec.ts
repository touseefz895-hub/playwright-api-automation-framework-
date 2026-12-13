import { test, expect } from '../../../utils/apiFixtures';
import { API_ENDPOINTS } from '../../../api/endpoints/endpoints';

test.describe('Users API Tests', () => {
test('USR-001: Verify all users can be retrieved', async ({ apiClient }) => {

  const response = await apiClient.get(API_ENDPOINTS.users.all);

  expect(response.status()).toBe(200);
  expect(response.headers()['content-type']).toContain('application/json');

  const responseBody = await response.json();

  expect(responseBody.users).toBeInstanceOf(Array);
  expect(responseBody.users.length).toBeGreaterThan(0);
  expect(responseBody.total).toBeGreaterThan(0);

  console.log('Total users:', responseBody.total);
  console.log('Users returned:', responseBody.users.length);   

});

test('USR-002: Verify user details can be retrieved by valid ID', async ({ apiClient }) => {
      const userId = 1;

  const response = await apiClient.get(
    API_ENDPOINTS.users.single(userId)
  );

  expect(response.status()).toBe(200);
  expect(response.headers()['content-type']).toContain('application/json');

  const user = await response.json();

  expect(user.id).toBe(userId);
  expect(user.firstName).toBeTruthy();
  expect(user.lastName).toBeTruthy();
  expect(user.email).toBeTruthy();
})

test('USR-003: Verify users can be searched by keyword', async ({ apiClient }) => {
  const searchKeyword = 'John';

  const response = await apiClient.get(
    `${API_ENDPOINTS.users.all}/search?q=${searchKeyword}`
  );

  expect(response.status()).toBe(200);
  expect(response.headers()['content-type']).toContain('application/json');

  const responseBody = await response.json();

  expect(responseBody.users).toBeInstanceOf(Array);
  expect(responseBody.users.length).toBeGreaterThan(0);
  expect(responseBody.total).toBeGreaterThan(0);

  console.log('Search keyword:', searchKeyword);
  console.log('Matching users:', responseBody.users.length);
});

test('USR-004: Verify user search returns empty results for a non-existing keyword', async ({ apiClient }) => {
  const searchKeyword = 'xyznonexistent';

  const response = await apiClient.get(
    `${API_ENDPOINTS.users.all}/search?q=${searchKeyword}`
  );

  expect(response.status()).toBe(200);
  expect(response.headers()['content-type']).toContain('application/json');

  const responseBody = await response.json();

  expect(responseBody.users).toBeInstanceOf(Array);
  expect(responseBody.users.length).toBe(0);
  expect(responseBody.total).toBe(0);
});

test('USR-005: Verify user response structure and data types', async ({ apiClient }) => {
  const response = await apiClient.get(
    API_ENDPOINTS.users.single(1)
  );

  expect(response.status()).toBe(200);
  expect(response.headers()['content-type']).toContain('application/json');

  const user = await response.json();

  expect(typeof user.id).toBe('number');
  expect(typeof user.firstName).toBe('string');
  expect(typeof user.lastName).toBe('string');
  expect(typeof user.email).toBe('string');
  expect(typeof user.age).toBe('number');
  expect(typeof user.gender).toBe('string');
  expect(typeof user.phone).toBe('string');
});
});