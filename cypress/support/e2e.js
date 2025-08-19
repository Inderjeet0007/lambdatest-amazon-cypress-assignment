import './commands';

// Prevent Amazon frontend JS errors from failing Cypress tests
Cypress.on('uncaught:exception', (err, runnable) => {
  // Log the error for debugging, but don't fail the test
  console.warn('Ignoring uncaught exception: ', err.message);
  return false;
});