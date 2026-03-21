const { defineConfig } = require('@playwright/test');

module.exports = defineConfig({
  testDir: './tests',
  timeout: 30000,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 1 : undefined,
  reporter: [['html'], ['list']],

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

    // Keep these for local runs if you want later.
    // For now, comment them out to stabilize CI first.

    // {
    //   name: 'firefox',
    //   use: {
    //     browserName: 'firefox',
    //     storageState: 'storage/auth.json'
    //   },
    //   dependencies: ['setup']
    // },
    // {
    //   name: 'webkit',
    //   use: {
    //     browserName: 'webkit',
    //     storageState: 'storage/auth.json'
    //   },
    //   dependencies: ['setup']
    // }
  ]
});