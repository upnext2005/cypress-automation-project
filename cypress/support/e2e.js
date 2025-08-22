// cypress/support/e2e.js
// This file is processed and loaded automatically before your test files

// Import custom commands
import './commands'

// Import utilities
import './utils/data-helpers'
import './utils/api-helpers'

// Performance monitoring setup
beforeEach(() => {
  // Track test performance
  cy.window().then((win) => {
    win.performance.mark('test-start')
  })
  
  // Set up common intercepts
  cy.intercept('GET', '/api/health', { statusCode: 200, body: { status: 'ok' } })
})

afterEach(() => {
  // Log test performance
  cy.window().then((win) => {
    win.performance.mark('test-end')
    win.performance.measure('test-duration', 'test-start', 'test-end')
    
    const measure = win.performance.getEntriesByName('test-duration')[0]
    if (measure) {
      cy.log(`Test completed in ${measure.duration.toFixed(2)}ms`)
      
      // Log warning for slow tests
      if (measure.duration > 10000) {
        cy.log(`⚠️ Slow test detected: ${measure.duration.toFixed(2)}ms`)
      }
    }
  })
  
  // Clean up after each test
  cy.clearAllStorage()
})

// Global error handling
Cypress.on('uncaught:exception', (err, runnable) => {
  // Ignore certain errors that don't affect test functionality
  if (err.message.includes('ResizeObserver loop limit exceeded')) {
    return false
  }
  if (err.message.includes('Non-Error promise rejection captured')) {
    return false
  }
  return true
})

// Network failure handling
Cypress.on('fail', (error, runnable) => {
  if (error.message.includes('cy.wait() timed out')) {
    cy.log('Network request timed out - this might be expected in some test scenarios')
    throw error
  }
  throw error
})

// Custom configuration based on environment
if (Cypress.env('environment') === 'ci') {
  // CI-specific configuration
  Cypress.config('video', false)
  Cypress.config('screenshotOnRunFailure', true)
}

// Add screenshot on test failure
Cypress.on('test:after:run', (test, runnable) => {
  if (test.state === 'failed') {
    cy.screenshotWithTimestamp(`failed-${test.title.replace(/\s+/g, '-')}`)
  }
})