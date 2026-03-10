import { defineConfig } from '@playwright/test';

export default defineConfig({
  timeout: 30000,
  reporter: [
    ['list'],
    ['html'],
    ['allure-playwright'],
  ],
  projects: [
    {
      name: 'API Tests',
      testMatch: /.*\.spec\.ts$/, // ensures your negative and positive API tests are picked
      use: {
        baseURL: 'https://petstore.swagger.io/v2',
        headless: true,
      },
    },
    {
      name: 'UI Tests',
      use: {
        baseURL: 'https://www.saucedemo.com/',
        headless: false,
        viewport: { width: 1280, height: 720 },
      },
    },
  ],
});