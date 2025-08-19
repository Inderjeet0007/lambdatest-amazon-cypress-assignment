import { extractPriceText } from '../support/utils/priceUtils';

export class ProductPage {
  priceContainer = 'body'; // we'll search within body for price candidates

  getPrice() {
    // return chainable that resolves to string
    return cy.get(this.priceContainer, { timeout: 20000 }).then($root => {
      const priceText = Cypress._.trim(extractPriceText($root));
      return priceText || 'Price not found';
    });
  }

  addToCart() {
    cy.addCurrentProductToCart();
  }
}