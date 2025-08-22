// cypress/e2e/forms/form-interactions.cy.js
// Form Interaction Tests

describe('Form Interactions', () => {
  beforeEach(() => {
    cy.visit('/forms')
  })

  it('should handle various input types', () => {
    // Text inputs
    cy.get('[data-cy="text-input"]').type('Hello World')
    cy.get('[data-cy="email-input"]').type('user@example.com')
    cy.get('[data-cy="password-input"]').type('password123')
    
    // Checkboxes and radio buttons
    cy.get('[data-cy="checkbox"]').check()
    cy.get('[data-cy="checkbox"]').uncheck()
    cy.get('[data-cy="radio-option1"]').check()
    
    // Select dropdowns
    cy.get('[data-cy="select-dropdown"]').select('Option 2')
    cy.get('[data-cy="multi-select"]').select(['Option 1', 'Option 3'])
    
    // Textarea
    cy.get('[data-cy="textarea"]').type('This is a long text\nwith multiple lines')
    
    // Number input
    cy.get('[data-cy="number-input"]').clear().type('42')
    
    // Date input
    cy.get('[data-cy="date-input"]').type('2025-12-31')
  })

  it('should handle form validation', () => {
    cy.get('[data-cy="submit-button"]').click()
    
    // Check validation messages
    cy.get('[data-cy="email-error"]').should('contain', 'Email is required')
    cy.get('[data-cy="name-error"]').should('contain', 'Name is required')
    
    // Fill required fields
    cy.get('[data-cy="name-input"]').type('John Doe')
    cy.get('[data-cy="email-input"]').type('john@example.com')
    
    cy.get('[data-cy="submit-button"]').click()
    cy.get('[data-cy="success-message"]').should('be.visible')
  })

  it('should handle dynamic form fields', () => {
    cy.get('[data-cy="add-field-button"]').click()
    cy.get('[data-cy="dynamic-field-1"]').should('be.visible')
    
    cy.get('[data-cy="add-field-button"]').click()
    cy.get('[data-cy="dynamic-field-2"]').should('be.visible')
    
    cy.get('[data-cy="remove-field-1"]').click()
    cy.get('[data-cy="dynamic-field-1"]').should('not.exist')
  })
})