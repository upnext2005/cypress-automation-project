// cypress/support/commands.js
// Custom Cypress Commands

// Authentication Commands
Cypress.Commands.add('login', (email, password) => {
  cy.session([email, password], () => {
    cy.visit('/login')
    cy.get('[data-cy="email"]').type(email)
    cy.get('[data-cy="password"]').type(password)
    cy.get('[data-cy="login-button"]').click()
    cy.url().should('not.include', '/login')
  })
})

Cypress.Commands.add('loginAsAdmin', () => {
  cy.login('admin@example.com', 'admin123')
})

Cypress.Commands.add('loginAsUser', () => {
  cy.login('user@example.com', 'user123')
})

Cypress.Commands.add('logout', () => {
  cy.get('[data-cy="user-menu"]').click()
  cy.get('[data-cy="logout-link"]').click()
  cy.url().should('include', '/login')
})

// Data Manipulation Commands
Cypress.Commands.add('createUser', (userData) => {
  return cy.request({
    method: 'POST',
    url: '/api/users',
    body: userData,
    headers: {
      'Authorization': `Bearer ${Cypress.env('API_TOKEN')}`
    }
  })
})

Cypress.Commands.add('deleteUser', (userId) => {
  return cy.request({
    method: 'DELETE',
    url: `/api/users/${userId}`,
    headers: {
      'Authorization': `Bearer ${Cypress.env('API_TOKEN')}`
    }
  })
})

Cypress.Commands.add('seedDatabase', () => {
  return cy.task('db:seed')
})

Cypress.Commands.add('cleanupDatabase', () => {
  return cy.task('db:cleanup')
})

// UI Interaction Commands
Cypress.Commands.add('dataCy', (selector) => {
  return cy.get(`[data-cy="${selector}"]`)
})

Cypress.Commands.add('fillForm', (formData) => {
  Object.keys(formData).forEach(key => {
    cy.dataCy(key).type(formData[key])
  })
})

Cypress.Commands.add('waitForLoader', (timeout = 10000) => {
  cy.get('[data-cy="loading"]', { timeout }).should('not.exist')
})

Cypress.Commands.add('waitForToast', (message, timeout = 5000) => {
  if (message) {
    cy.get('[data-cy="toast"]', { timeout }).should('contain', message)
  } else {
    cy.get('[data-cy="toast"]', { timeout }).should('be.visible')
  }
})

// Network Commands
Cypress.Commands.add('interceptAPI', (method, url, response, alias) => {
  cy.intercept(method, url, response).as(alias)
})

Cypress.Commands.add('stubExternalAPIs', () => {
  // Stub common external APIs
  cy.intercept('GET', '**/api/external/**', { fixture: 'external-api-response.json' })
  cy.intercept('GET', '**/maps/api/**', { fixture: 'maps-response.json' })
})

// File Operations
Cypress.Commands.add('uploadFile', (selector, filePath, options = {}) => {
  cy.get(selector).selectFile(filePath, options)
})

Cypress.Commands.add('downloadFile', (downloadSelector, expectedFilename) => {
  cy.get(downloadSelector).click()
  cy.readFile(`cypress/downloads/${expectedFilename}`).should('exist')
})

// Viewport Commands
Cypress.Commands.add('testResponsive', (testCallback) => {
  const viewports = [
    { width: 375, height: 667, name: 'Mobile' },
    { width: 768, height: 1024, name: 'Tablet' },
    { width: 1920, height: 1080, name: 'Desktop' }
  ]

  viewports.forEach(viewport => {
    cy.viewport(viewport.width, viewport.height)
    cy.log(`Testing on ${viewport.name} (${viewport.width}x${viewport.height})`)
    testCallback(viewport)
  })
})

// Retry Commands
Cypress.Commands.add('retryOperation', (operation, maxRetries = 3) => {
  const attempt = (retryCount = 0) => {
    return operation().catch((error) => {
      if (retryCount < maxRetries) {
        cy.log(`Retry attempt ${retryCount + 1}/${maxRetries}`)
        cy.wait(1000) // Wait before retry
        return attempt(retryCount + 1)
      } else {
        throw error
      }
    })
  }
  
  return attempt()
})

// Performance Commands
Cypress.Commands.add('measurePerformance', (actionCallback) => {
  cy.window().then((win) => {
    win.performance.mark('test-start')
  })
  
  actionCallback()
  
  cy.window().then((win) => {
    win.performance.mark('test-end')
    win.performance.measure('test-duration', 'test-start', 'test-end')
    
    const measure = win.performance.getEntriesByName('test-duration')[0]
    cy.log(`Operation completed in ${measure.duration.toFixed(2)}ms`)
    
    // Fail test if too slow
    if (measure.duration > 30000) {
      throw new Error(`Operation took too long: ${measure.duration}ms`)
    }
  })
})

// Screenshot Commands
Cypress.Commands.add('screenshotWithTimestamp', (name) => {
  const timestamp = new Date().toISOString().replace(/[:.]/g, '-')
  cy.screenshot(`${name}-${timestamp}`)
})

// Accessibility Commands
Cypress.Commands.add('checkA11y', (selector) => {
  // Basic accessibility checks
  if (selector) {
    cy.get(selector).should('have.attr', 'aria-label').or('have.attr', 'aria-labelledby')
  } else {
    cy.get('img').each(($img) => {
      cy.wrap($img).should('have.attr', 'alt')
    })
  }
})

// Local Storage Commands
Cypress.Commands.add('clearAllStorage', () => {
  cy.clearLocalStorage()
  cy.clearCookies()
  cy.window().then((win) => {
    win.sessionStorage.clear()
  })
})

Cypress.Commands.add('setLocalStorage', (key, value) => {
  cy.window().then((win) => {
    win.localStorage.setItem(key, JSON.stringify(value))
  })
})

Cypress.Commands.add('getLocalStorage', (key) => {
  return cy.window().then((win) => {
    const item = win.localStorage.getItem(key)
    return item ? JSON.parse(item) : null
  })
})

// Console Commands
Cypress.Commands.add('noConsoleErrors', () => {
  cy.window().then((win) => {
    cy.stub(win.console, 'error').as('consoleError')
  })
  
  // At the end of test, check for errors
  cy.then(() => {
    cy.get('@consoleError').should('not.have.been.called')
  })
})