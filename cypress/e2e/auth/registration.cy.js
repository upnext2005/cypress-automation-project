// cypress/e2e/auth/registration.cy.js
// User Registration Tests

describe('User Registration', () => {
  beforeEach(() => {
    cy.visit('/register')
  })

  it('should register new user with valid data', () => {
    const uniqueEmail = `user${Date.now()}@example.com`
    
    cy.get('[data-cy="firstName"]').type('John')
    cy.get('[data-cy="lastName"]').type('Doe')
    cy.get('[data-cy="email"]').type(uniqueEmail)
    cy.get('[data-cy="password"]').type('SecurePass123!')
    cy.get('[data-cy="confirmPassword"]').type('SecurePass123!')
    cy.get('[data-cy="terms-checkbox"]').check()
    cy.get('[data-cy="register-button"]').click()
    
    cy.url().should('include', '/welcome')
    cy.get('[data-cy="success-message"]').should('contain', 'Registration successful')
  })

  it('should validate email format', () => {
    cy.get('[data-cy="email"]').type('invalid-email')
    cy.get('[data-cy="password"]').type('password123')
    cy.get('[data-cy="register-button"]').click()
    
    cy.get('[data-cy="email-error"]').should('contain', 'Invalid email format')
  })

  it('should validate password strength', () => {
    cy.get('[data-cy="password"]').type('weak')
    cy.get('[data-cy="password-strength"]').should('contain', 'Password too weak')
    
    cy.get('[data-cy="password"]').clear().type('StrongPass123!')
    cy.get('[data-cy="password-strength"]').should('contain', 'Strong password')
  })

  it('should test with multiple data sets', () => {
    cy.fixture('testUsers.json').then((users) => {
      users.forEach((user) => {
        cy.visit('/registration')
        
        cy.get('[data-cy="firstName"]').type(user.firstName)
        cy.get('[data-cy="lastName"]').type(user.lastName)
        cy.get('[data-cy="email"]').type(user.email)
        cy.get('[data-cy="password"]').type(user.password)
        cy.get('[data-cy="submit"]').click()
        
        cy.get('[data-cy="success-message"]')
          .should('contain', `Welcome ${user.firstName}`)
      })
    })
  })
})