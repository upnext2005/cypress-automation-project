// cypress/e2e/shopping/cart-management.cy.js
// Shopping Cart Management Tests

describe('Shopping Cart', () => {
  beforeEach(() => {
    cy.visit('/products')
  })

  it('should add item to cart', () => {
    cy.get('[data-cy="product-card"]').first().within(() => {
      cy.get('[data-cy="product-title"]').invoke('text').as('productName')
      cy.get('[data-cy="add-to-cart"]').click()
    })
    
    cy.get('[data-cy="cart-icon"]').click()
    cy.get('@productName').then((productName) => {
      cy.get('[data-cy="cart-item"]').should('contain', productName)
    })
    
    cy.get('[data-cy="cart-count"]').should('contain', '1')
  })

  it('should update item quantity', () => {
    // Add item to cart
    cy.get('[data-cy="product-card"]').first().find('[data-cy="add-to-cart"]').click()
    
    cy.visit('/cart')
    
    // Increase quantity
    cy.get('[data-cy="quantity-increase"]').click()
    cy.get('[data-cy="quantity-input"]').should('have.value', '2')
    
    // Decrease quantity
    cy.get('[data-cy="quantity-decrease"]').click()
    cy.get('[data-cy="quantity-input"]').should('have.value', '1')
  })

  it('should remove item from cart', () => {
    // Add item to cart
    cy.get('[data-cy="product-card"]').first().find('[data-cy="add-to-cart"]').click()
    
    cy.visit('/cart')
    cy.get('[data-cy="cart-item"]').should('have.length', 1)
    
    cy.get('[data-cy="remove-item"]').click()
    cy.get('[data-cy="cart-empty-message"]').should('be.visible')
    cy.get('[data-cy="cart-count"]').should('contain', '0')
  })

  it('should calculate total price correctly', () => {
    // Add multiple items
    cy.get('[data-cy="product-card"]').first().within(() => {
      cy.get('[data-cy="product-price"]').invoke('text').as('firstPrice')
      cy.get('[data-cy="add-to-cart"]').click()
    })
    
    cy.get('[data-cy="product-card"]').eq(1).within(() => {
      cy.get('[data-cy="product-price"]').invoke('text').as('secondPrice')
      cy.get('[data-cy="add-to-cart"]').click()
    })
    
    cy.visit('/cart')
    
    cy.get('@firstPrice').then((firstPrice) => {
      cy.get('@secondPrice').then((secondPrice) => {
        const total = parseFloat(firstPrice.replace('$', '')) + parseFloat(secondPrice.replace('$', ''))
        cy.get('[data-cy="cart-total"]').should('contain', `$${total.toFixed(2)}`)
      })
    })
  })
})