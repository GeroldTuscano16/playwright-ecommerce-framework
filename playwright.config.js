const { defineConfig } = require('@playwright/test');

module.exports = defineConfig({
  testDir: './tests',
  timeout: 30000,

  use: {
    baseURL: 'https://www.saucedemo.com',
    headless: true,
    screenshot: 'only-on-failure',
    video: 'retain-on-failure'
  },

  projects: [
    {
      name: 'setup',
      testMatch: /.*\.setup\.js/
    },
    {
      name: 'chromium',
      use: {
        browserName: 'chromium',
        storageState: 'storage/auth.json'
      },
      dependencies: ['setup']
    },
    {
      name: 'firefox',
      use: {
        browserName: 'firefox',
        storageState: 'storage/auth.json'
      },
      dependencies: ['setup']
    },
    {
      name: 'webkit',
      use: {
        browserName: 'webkit',
        storageState: 'storage/auth.json'
      },
      dependencies: ['setup']
    }
  ]
});