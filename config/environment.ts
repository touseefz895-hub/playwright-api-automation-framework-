import 'dotenv/config';

const apiBaseUrl = process.env.API_BASE_URL;

if (!apiBaseUrl) {
  throw new Error('API_BASE_URL is missing. Please check your .env file.');
}

export const environment = {
  apiBaseUrl,
};