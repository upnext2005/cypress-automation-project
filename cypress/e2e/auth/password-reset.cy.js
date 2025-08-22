// cypress/e2e/auth/password-reset.cy.js
// Password Reset Tests

describe('Password Reset', () => {
  it('should request password reset', () => {
    cy.visit('/forgot-password')
    
    cy.intercept('POST', '/api/auth/forgot-password', {
      statusCode: 200,
      body: { message: 'Reset link sent' }
    }).as('forgotPassword')
    
    cy.get('[data-cy="email"]').type('user@example.com')
    cy.get('[data-cy="reset-button"]').click()
    
    cy.wait('@forgotPassword')
    cy.get('[data-cy="success-message"]').should('contain', 'Reset link sent')
  })

  it('should reset password with valid token', () => {
    cy.visit('/reset-password?token=valid-token')
    
    cy.get('[data-cy="new-password"]').type('NewSecurePassword123!')
    cy.get('[data-cy="confirm-password"]').type('NewSecurePassword123!')
    cy.get('[data-cy="reset-button"]').click()
    
    cy.url().should('include', '/login')
    cy.get('[data-cy="success-message"]').should('contain', 'Password reset successful')
  })
})