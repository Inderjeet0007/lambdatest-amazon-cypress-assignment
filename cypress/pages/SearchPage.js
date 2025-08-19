export class SearchPage {
  searchInput = '#twotabsearchtextbox';
  searchSubmit = '#nav-search-submit-button';
  // All search results; we’ll click the first product link that has a title
  firstResultLink = 'div.s-main-slot [data-component-type="s-search-result"] a';

  visitHome(baseUrl = '/') {
    cy.visit(baseUrl);
    cy.acceptCookiesIfPresent();
  }

  searchFor(query) {
    cy.get(this.searchInput).clear().type(query, { delay: 20 });
    cy.get(this.searchSubmit).click();
  }

  openFirstResult() {
    cy.get(this.firstResultLink, { timeout: 30000 })
      .first()
      .should('have.attr', 'href')
      .then(href => {
        // Open in same tab instead of target=_blank
        cy.visit(href);
      });
  }
}