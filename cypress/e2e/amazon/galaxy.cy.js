import { SearchPage } from '../../pages/SearchPage';
import { ProductPage } from '../../pages/ProductPage';
import { CartPage } from '../../pages/CartPage';

const searchPage = new SearchPage();
const productPage = new ProductPage();
const cartPage = new CartPage();

describe('Test Case 2: Galaxy - Amazon add to cart and print price', () => {
  it('Search Galaxy, add to cart, and print device price', () => {
    searchPage.visitHome('/');

    cy.fixture('testData').then(data => {
      const galaxyQuery = data.galaxyQuery || 'Samsung Galaxy';
      searchPage.searchFor(galaxyQuery);
    });

    searchPage.openFirstResult();

    productPage.getPrice().then(devicePrice => {
      cy.log(`📦 Galaxy Product Detail Page Price: ${devicePrice}`);
      productPage.addToCart();
      cy.goToCart();
      cartPage.getAnyCartPrice().then(cartPrice => {
        cy.log(`🛒 Galaxy Price in Cart: ${cartPrice}`);
        // eslint-disable-next-line no-console
        console.log(`Galaxy Product Detail Page Price: ${devicePrice} | Cart Price: ${cartPrice}`);
      });
    });
  });
});