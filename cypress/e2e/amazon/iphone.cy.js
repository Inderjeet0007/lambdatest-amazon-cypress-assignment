import { SearchPage } from '../../pages/SearchPage';
import { ProductPage } from '../../pages/ProductPage';
import { CartPage } from '../../pages/CartPage';

const searchPage = new SearchPage();
const productPage = new ProductPage();
const cartPage = new CartPage();

describe('Test Case 1: iPhone - Amazon add to cart and print price', () => {
  it('Search iPhone, add to cart, and print device price', () => {
    searchPage.visitHome('/');

    // Search for any iPhone (from fixture, readable variable)
    cy.fixture('testData').then(data => {
      const iphoneQuery = data.iphoneQuery || 'iPhone';
      searchPage.searchFor(iphoneQuery);
    });

    // Open first result Product Detail Page
    searchPage.openFirstResult();

    // Grab price from Product Detail Page and log it
    productPage.getPrice().then(devicePrice => {
      cy.log(`📦 iPhone Product Detail Page Price: ${devicePrice}`);
      // Add to cart
      productPage.addToCart();
      // Go to cart and print cart price too
      cy.goToCart();
      cartPage.getAnyCartPrice().then(cartPrice => {
        cy.log(`🛒 iPhone Price in Cart: ${cartPrice}`);
        console.log(`iPhone Product Detail Page Price: ${devicePrice} | Cart Price: ${cartPrice}`);
      });
    });
  });
});