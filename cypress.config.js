const { defineConfig } = require('cypress');

module.exports = defineConfig({
  video: true,
  viewportWidth: 1366,
  viewportHeight: 768,
  defaultCommandTimeout: 20000,
  pageLoadTimeout: 120000,
  chromeWebSecurity: false, // Amazon throws cross-origin assets; disable for reliability
  e2e: {
    baseUrl: 'https://www.amazon.in',
    specPattern: 'cypress/e2e/**/*.cy.js',
    setupNodeEvents(on, config) {
      return config;
    }
  }
});