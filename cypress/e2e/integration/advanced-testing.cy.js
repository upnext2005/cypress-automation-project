// cypress/e2e/integration/advanced-testing.cy.js
// Advanced Testing Techniques

describe('Advanced Testing Techniques', () => {
  beforeEach(() => {
    // Stub external APIs
    cy.stubExternalAPIs()
  })

  it('should test with different viewport sizes', () => {
    cy.testResponsive((viewport) => {
      cy.visit('/responsive-page')
      
      if (viewport.width < 768) {
        cy.dataCy('mobile-menu').should('be.visible')
        cy.dataCy('desktop-nav').should('not.be.visible')
      } else {
        cy.dataCy('mobile-menu').should('not.be.visible')
        cy.dataCy('desktop-nav').should('be.visible')
      }
    })
  })

  it('should measure performance', () => {
    cy.measurePerformance(() => {
      cy.visit('/performance-test')
      cy.dataCy('heavy-component').should('be.visible')
      cy.dataCy('data-table').should('contain', 'data')
    })
  })

  it('should test with database operations', () => {
    // Seed database with test data
    cy.seedDatabase()
    
    cy.visit('/users')
    cy.dataCy('user-list').should('have.length.at.least', 1)
    
    // Create user via API
    cy.generateUserData().then((userData) => {
      cy.createUserViaAPI(userData).then((response) => {
        cy.validateAPIResponse(response, {
          id: 'number',
          email: 'string',
          firstName: 'string'
        })
        
        // Verify user appears in UI
        cy.reload()
        cy.dataCy('user-list').should('contain', userData.email)
        
        // Clean up
        cy.deleteUserViaAPI(response.body.id)
      })
    })
  })

  it('should handle conditional testing', () => {
    cy.visit('/dynamic-page')
    
    // Handle elements that may or may not exist
    cy.get('body').then($body => {
      if ($body.find('[data-cy="promotional-banner"]').length > 0) {
        cy.dataCy('promotional-banner').should('be.visible')
        cy.dataCy('close-banner').click()
      }
    })
    
    // Continue with main test
    cy.dataCy('main-content').should('be.visible')
  })

  it('should test file operations', () => {
    cy.visit('/file-operations')
    
    // Upload file
    cy.uploadFile('[data-cy="file-input"]', 'cypress/fixtures/sample-document.pdf')
    cy.dataCy('upload-success').should('be.visible')
    
    // Download file
    cy.downloadFile('[data-cy="download-btn"]', 'downloaded-file.pdf')
  })

  it('should test with retry mechanism', () => {
    cy.retryOperation(() => {
      cy.visit('/flaky-page')
      cy.dataCy('unstable-element', { timeout: 5000 }).should('be.visible')
      cy.dataCy('data-content').should('contain', 'loaded')
    })
  })

  it('should test accessibility', () => {
    cy.visit('/accessibility-test')
    
    // Check basic accessibility
    cy.checkA11y()
    
    // Test keyboard navigation
    cy.get('body').tab()
    cy.focused().should('have.attr', 'data-cy', 'first-focusable')
    
    // Test screen reader attributes
    cy.dataCy('main-heading').should('have.attr', 'role', 'heading')
    cy.dataCy('navigation').should('have.attr', 'aria-label')
  })

  it('should handle network failures gracefully', () => {
    // Mock network failure
    cy.intercept('GET', '/api/data', { forceNetworkError: true }).as('networkError')
    
    cy.visit('/network-dependent-page')
    cy.wait('@networkError')
    
    // Verify error handling
    cy.dataCy('error-message')
      .should('be.visible')
      .and('contain', 'Network error')
    
    cy.dataCy('retry-button').should('be.visible')
  })

  it('should test with generated test data', () => {
    cy.generateUserData().then((userData) => {
      cy.visit('/registration')
      
      cy.fillForm({
        firstName: userData.firstName,
        lastName: userData.lastName,
        email: userData.email,
        password: userData.password
      })
      
      cy.dataCy('register-button').click()
      cy.dataCy('success-message').should('contain', `Welcome ${userData.firstName}`)
    })
  })
})