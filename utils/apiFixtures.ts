
import { test as base } from '@playwright/test';
import { APIClient } from '../api/clients/apiClient';

type APIFixtures = {
  apiClient: APIClient;
};

export const test = base.extend<APIFixtures>({
  apiClient: async ({ request }, use) => {
    const client = new APIClient(request);

    await use(client);
  },
});

export { expect } from '@playwright/test';