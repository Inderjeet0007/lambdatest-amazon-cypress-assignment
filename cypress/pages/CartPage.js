export class CartPage {
  // Several price fallbacks inside cart rows or subtotal
  cartItemPriceSelectors = [
    'span.sc-product-price',
    '.sc-list-item-content .a-price .a-offscreen',
    '#sc-subtotal-amount-activecart .a-offscreen',
    '#sc-subtotal-amount-buybox .a-offscreen'
  ];

  getAnyCartPrice() {
    return cy.get('body').then($root => {
      let priceText = '';
      for (const sel of this.cartItemPriceSelectors) {
        const el = $root.find(sel);
        if (el && el.length) {
          priceText = Cypress.$(el[0]).text().trim();
          if (priceText) break;
        }
      }
      return priceText || 'Price not found (cart)';
    });
  }
}