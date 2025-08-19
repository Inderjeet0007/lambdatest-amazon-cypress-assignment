Cypress.Commands.add('acceptCookiesIfPresent', () => {
  // EU/IN cookie banners vary; click if found; ignore if not.
  const selectors = [
    '#sp-cc-accept',              // typical EU banner accept
    'input#accept-cookie-banner', // alt
    'input[name="accept"]'
  ];
  cy.document().then(doc => {
    const el = selectors.map(s => doc.querySelector(s)).find(Boolean);
    if (el) cy.wrap(el).click({ force: true });
  });
});

Cypress.Commands.add('closeAnyModalIfPresent', () => {
  // Closes occasional overlays: sign-in nag, warranty popup, coverage upsell, location, etc.
  const selectors = [
    'button[aria-label="Close"]',
    'input[name="submit.close-attach-modal"]',
    '#attach-close_sideSheet-link',
    '#aod-close',                  // other deals overlay
    '.a-button-close'
  ];
  cy.document().then(doc => {
    const el = selectors.map(s => doc.querySelector(s)).find(Boolean);
    if (el) cy.wrap(el).click({ force: true });
  });
});

Cypress.Commands.add('goToCart', () => {
  // Nav cart icon is very stable.
  cy.get('#nav-cart', { timeout: 15000 }).click();
});

Cypress.Commands.add('addCurrentProductToCart', () => {
  // Target only the visible add-to-cart button
  cy.get('input#add-to-cart-button')
    .filter(':visible')               // keep only the one that’s visible
    .first()
    .should('be.enabled')
    .click({ force: true });

  // Handle post-add popups (warranty/coverage) non-blocking
  cy.closeAnyModalIfPresent();

  // Wait for any confirmation banner (best-effort; don’t hard fail if absent)
  cy.get('body').then($b => {
    if ($b.find('#NATC_SMART_WAGON_CONF_MSG_SUCCESS, #attachDisplayAddBaseAlert').length) {
      cy.wrap($b).should('contain.text', 'Added to Cart');
    }
  });
});