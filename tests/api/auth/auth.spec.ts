import { test, expect } from '../../../utils/apiFixtures';
import { API_ENDPOINTS } from '../../../api/endpoints/endpoints';

const validCredentials = {
  username: 'emilys',
  password: 'emilyspass',
};

test('AUTH-001: Verify user can log in with valid credentials', async ({ apiClient }) => {
  const response = await apiClient.post(
    API_ENDPOINTS.auth.login,
    validCredentials
  );

  expect(response.status()).toBe(200);

  const responseBody = await response.json();

  expect(responseBody.username).toBe(validCredentials.username);
  expect(responseBody.accessToken).toBeTruthy();
  expect(responseBody.refreshToken).toBeTruthy();
});

test('AUTH-002: Verify login fails with invalid credentials', async ({ apiClient }) => {
  const invalidCredentials = {
    username: 'emilys',
    password: 'wrongpassword',
  };

  const response = await apiClient.post(
    API_ENDPOINTS.auth.login,
    invalidCredentials
  );

  expect(response.status()).toBe(400);

  const responseBody = await response.json();

  expect(responseBody.message).toBeTruthy();
});

// AUTH-003
test('AUTH-003: Verify login response structure and data types', async ({ apiClient }) => {
  const response = await apiClient.post(
    API_ENDPOINTS.auth.login,
    validCredentials
  );

  expect(response.status()).toBe(200);

  const user = await response.json();

  expect(typeof user.id).toBe('number');
  expect(typeof user.username).toBe('string');
  expect(typeof user.email).toBe('string');
  expect(typeof user.firstName).toBe('string');
  expect(typeof user.lastName).toBe('string');
  expect(typeof user.accessToken).toBe('string');
  expect(typeof user.refreshToken).toBe('string');
});

// AUTH-004
test('AUTH-004: Verify login fails when required credentials are missing', async ({ apiClient }) => {
  const incompleteCredentials = {
    username: 'emilys',
  };

  const response = await apiClient.post(
    API_ENDPOINTS.auth.login,
    incompleteCredentials
  );

  expect(response.status()).toBe(400);

  const responseBody = await response.json();

  expect(responseBody.message).toBeTruthy();
});

// AUTH-005
test('AUTH-005: Verify authenticated user details can be retrieved successfully', async ({ apiClient, request }) => {
  // First, log in to obtain an access token
  const loginResponse = await apiClient.post(
    API_ENDPOINTS.auth.login,
    validCredentials
  );

  expect(loginResponse.status()).toBe(200);

  const loginData = await loginResponse.json();
  const accessToken = loginData.accessToken;

  // Use the access token to retrieve current user details
  const response = await request.get(
    API_ENDPOINTS.auth.currentUser,
    {
      headers: {
        Authorization: `Bearer ${accessToken}`,
      },
    }
  );

  expect(response.status()).toBe(200);

  const user = await response.json();

  expect(user.id).toBe(loginData.id);
  expect(user.username).toBe(validCredentials.username);
  expect(user.email).toBeTruthy();
});