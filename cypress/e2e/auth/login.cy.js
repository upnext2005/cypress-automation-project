// cypress/e2e/auth/login.cy.js
// Authentication Tests - Login Flow

describe('Login Page', () => {
  beforeEach(() => {
    cy.visit('/login')
  })

  it('should display login form', () => {
    cy.get('[data-cy="login-form"]').should('be.visible')
    cy.get('[data-cy="email-input"]').should('be.visible')
    cy.get('[data-cy="password-input"]').should('be.visible')
    cy.get('[data-cy="submit-button"]').should('be.visible')
  })

  it('should show error for invalid credentials', () => {
    cy.get('[data-cy="email-input"]').type('wrong@email.com')
    cy.get('[data-cy="password-input"]').type('wrongpassword')
    cy.get('[data-cy="submit-button"]').click()
    
    cy.get('[data-cy="error-message"]')
      .should('be.visible')
      .and('contain', 'Invalid credentials')
  })

  it('should login with valid credentials', () => {
    cy.get('[data-cy="email-input"]').type('user@example.com')
    cy.get('[data-cy="password-input"]').type('correctpassword')
    cy.get('[data-cy="submit-button"]').click()
    
    cy.url().should('include', '/dashboard')
    cy.get('[data-cy="welcome-message"]').should('contain', 'Welcome')
  })
  
  it('should handle login flow with session', () => {
    // Intercept login API
    cy.intercept('POST', '/api/auth/login', {
      statusCode: 200,
      body: {
        token: 'jwt-token-here',
        user: { id: 1, name: 'John Doe', role: 'admin' }
      }
    }).as('login')

    cy.get('[data-cy="email"]').type('admin@example.com')
    cy.get('[data-cy="password"]').type('password123')
    cy.get('[data-cy="login-button"]').click()

    cy.wait('@login')
    cy.url().should('include', '/dashboard')
    
    // Verify token storage
    cy.window().its('localStorage.token').should('exist')
  })

  it('should handle protected routes', () => {
    // Visit protected route without authentication
    cy.visit('/admin')
    cy.url().should('include', '/login')
    
    // Login and access protected route
    cy.login('admin@example.com', 'password123') // Custom command
    cy.visit('/admin')
    cy.get('[data-cy="admin-panel"]').should('be.visible')
  })
})