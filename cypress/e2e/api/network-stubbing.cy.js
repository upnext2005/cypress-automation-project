// cypress/e2e/api/network-stubbing.cy.js
// Network Request Stubbing Tests

describe('Network Stubbing', () => {
  it('should stub API responses', () => {
    // Stub successful response
    cy.intercept('GET', '/api/users', {
      statusCode: 200,
      body: {
        users: [
          { id: 1, name: 'John Doe', email: 'john@example.com' },
          { id: 2, name: 'Jane Smith', email: 'jane@example.com' }
        ]
      }
    }).as('getUsers')

    cy.visit('/users')
    cy.wait('@getUsers')
    
    cy.get('[data-cy="user-list"]').should('contain', 'John Doe')
    cy.get('[data-cy="user-list"]').should('contain', 'Jane Smith')
  })

  it('should test error handling', () => {
    // Stub error response
    cy.intercept('GET', '/api/users', {
      statusCode: 500,
      body: { error: 'Internal Server Error' }
    }).as('getUsersError')

    cy.visit('/users')
    cy.wait('@getUsersError')
    
    cy.get('[data-cy="error-message"]')
      .should('be.visible')
      .and('contain', 'Failed to load users')
  })

  it('should test dynamic responses', () => {
    // Dynamic response based on request
    cy.intercept('POST', '/api/login', (req) => {
      if (req.body.username === 'admin') {
        req.reply({ statusCode: 200, body: { token: 'abc123' } })
      } else {
        req.reply({ statusCode: 401, body: { error: 'Invalid credentials' } })
      }
    }).as('login')

    cy.visit('/login')
    cy.get('[data-cy="username"]').type('admin')
    cy.get('[data-cy="password"]').type('password')
    cy.get('[data-cy="submit"]').click()
    
    cy.wait('@login')
    cy.url().should('include', '/dashboard')
  })

  it('should simulate network delays', () => {
    cy.intercept('GET', '/api/data', (req) => {
      req.reply((res) => {
        // Simulate slow network
        setTimeout(() => {
          res.send({ fixture: 'data.json' })
        }, 2000)
      })
    }).as('slowData')

    cy.visit('/data')
    cy.get('[data-cy="loading"]').should('be.visible')
    cy.wait('@slowData')
    cy.get('[data-cy="loading"]').should('not.exist')
    cy.get('[data-cy="data-content"]').should('be.visible')
  })
})