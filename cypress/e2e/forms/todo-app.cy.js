// cypress/e2e/forms/todo-app.cy.js
// Todo Application E2E Tests

describe('Todo Application', () => {
  beforeEach(() => {
    cy.visit('/todos')
  })

  it('should manage todo items', () => {
    // Add new todo
    cy.get('[data-cy="new-todo"]').type('Learn Cypress{enter}')
    cy.get('[data-cy="todo-list"]').should('contain', 'Learn Cypress')
    
    // Mark as complete
    cy.get('[data-cy="todo-item"]')
      .contains('Learn Cypress')
      .parent()
      .find('[data-cy="toggle"]')
      .click()
    
    // Verify completion
    cy.get('[data-cy="todo-item"]')
      .contains('Learn Cypress')
      .should('have.class', 'completed')
    
    // Delete todo
    cy.get('[data-cy="todo-item"]')
      .contains('Learn Cypress')
      .parent()
      .find('[data-cy="delete"]')
      .click()
    
    // Verify deletion
    cy.get('[data-cy="todo-list"]').should('not.contain', 'Learn Cypress')
  })

  it('should filter todos', () => {
    // Create multiple todos
    cy.get('[data-cy="new-todo"]').type('Task 1{enter}')
    cy.get('[data-cy="new-todo"]').type('Task 2{enter}')
    
    // Complete first task
    cy.get('[data-cy="todo-item"]')
      .first()
      .find('[data-cy="toggle"]')
      .click()
    
    // Filter by completed
    cy.get('[data-cy="filter-completed"]').click()
    cy.get('[data-cy="todo-list"]').should('contain', 'Task 1')
    cy.get('[data-cy="todo-list"]').should('not.contain', 'Task 2')
    
    // Filter by active
    cy.get('[data-cy="filter-active"]').click()
    cy.get('[data-cy="todo-list"]').should('not.contain', 'Task 1')
    cy.get('[data-cy="todo-list"]').should('contain', 'Task 2')
  })
})