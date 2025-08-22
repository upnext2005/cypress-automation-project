// cypress/e2e/shopping/product-list.cy.js
// Product List and Shopping Tests

describe('Product List', () => {
  beforeEach(() => {
    cy.visit('/products')
  })

  it('should display product list', () => {
    cy.get('[data-cy="product-card"]').should('have.length.at.least', 1)
    
    cy.get('[data-cy="product-card"]').first().within(() => {
      cy.get('[data-cy="product-title"]').should('be.visible')
      cy.get('[data-cy="product-price"]').should('be.visible')
      cy.get('[data-cy="product-image"]').should('be.visible')
      cy.get('[data-cy="add-to-cart"]').should('be.visible')
    })
  })

  it('should filter products by category', () => {
    cy.get('[data-cy="category-filter"]').select('Electronics')
    cy.get('[data-cy="product-card"]').should('have.length.at.least', 1)
    
    cy.get('[data-cy="product-card"]').each(($card) => {
      cy.wrap($card).find('[data-cy="product-category"]').should('contain', 'Electronics')
    })
  })

  it('should search for products', () => {
    cy.get('[data-cy="search-input"]').type('laptop')
    cy.get('[data-cy="search-button"]').click()
    
    cy.get('[data-cy="product-card"]').should('have.length.at.least', 1)
    cy.get('[data-cy="product-title"]').should('contain.text', 'laptop')
  })

  it('should sort products by price', () => {
    cy.get('[data-cy="sort-dropdown"]').select('Price: Low to High')
    
    let previousPrice = 0
    cy.get('[data-cy="product-price"]').each(($price) => {
      const currentPrice = parseFloat($price.text().replace('$', ''))
      expect(currentPrice).to.be.at.least(previousPrice)
      previousPrice = currentPrice
    })
  })

  it('should handle pagination', () => {
    cy.get('[data-cy="product-card"]').its('length').then((firstPageCount) => {
      cy.get('[data-cy="next-page"]').click()
      cy.url().should('include', 'page=2')
      
      cy.get('[data-cy="product-card"]').should('have.length', firstPageCount)
      
      cy.get('[data-cy="prev-page"]').click()
      cy.url().should('include', 'page=1')
    })
  })
})