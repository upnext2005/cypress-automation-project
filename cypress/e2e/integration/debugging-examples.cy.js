// cypress/e2e/integration/debugging-examples.cy.js
// Debugging and Troubleshooting Examples

describe('Debugging Examples', () => {
  it('should demonstrate visual debugging', () => {
    cy.visit('/debug-page')
    
    // Take screenshot before action
    cy.screenshot('before-interaction')
    
    // Highlight element for debugging
    cy.dataCy('problematic-element')
      .then($el => {
        $el.css('border', '3px solid red')
      })
      .screenshot('highlighted-element')
    
    // Check element dimensions
    cy.dataCy('container').then($el => {
      const rect = $el[0].getBoundingClientRect()
      cy.log(`Element dimensions: ${rect.width}x${rect.height}`)
      cy.log(`Element position: ${rect.top}, ${rect.left}`)
    })
    
    // Use debug() to inspect elements
    cy.dataCy('complex-element').debug()
  })

  it('should capture console logs and network activity', () => {
    // Capture console logs
    cy.window().then((win) => {
      cy.stub(win.console, 'error').as('consoleError')
      cy.stub(win.console, 'log').as('consoleLog')
    })
    
    // Monitor network requests
    cy.intercept('**').as('allRequests')
    
    cy.visit('/console-test-page')
    
    // Trigger action that might cause issues
    cy.dataCy('trigger-button').click()
    
    // Check for console errors
    cy.get('@consoleError').should('not.have.been.called')
    
    // Review network activity
    cy.get('@allRequests.all').then((interceptions) => {
      cy.log(`Total requests: ${interceptions.length}`)
      interceptions.forEach((req, index) => {
        cy.log(`Request ${index}: ${req.request.method} ${req.request.url}`)
      })
    })
  })

  it('should trace data through the application', () => {
    // Set up data monitoring
    cy.intercept('POST', '/api/users', (req) => {
      cy.log('User creation request:', req.body)
      req.reply((res) => {
        cy.log('User creation response:', res.body)
        res.send(res.body)
      })
    }).as('createUser')
    
    // Monitor local storage changes
    cy.window().then((win) => {
      const originalSetItem = win.localStorage.setItem
      win.localStorage.setItem = function(key, value) {
        cy.log(`LocalStorage set: ${key} = ${value}`)
        return originalSetItem.call(this, key, value)
      }
    })
    
    cy.visit('/user-creation')
    
    // Fill form and submit
    cy.dataCy('name').type('John Doe')
    cy.dataCy('email').type('john@example.com')
    cy.dataCy('submit').click()
    
    // Verify data flow
    cy.wait('@createUser')
    cy.window().its('localStorage.currentUser').should('exist')
  })

  it('should handle performance issues', () => {
    cy.visit('/performance-heavy-page')
    
    // Monitor performance metrics
    cy.window().then((win) => {
      const navigation = win.performance.getEntriesByType('navigation')[0]
      
      cy.log(`DOM Content Loaded: ${navigation.domContentLoadedEventEnd}ms`)
      cy.log(`Page Load Complete: ${navigation.loadEventEnd}ms`)
      
      // Check for performance issues
      if (navigation.loadEventEnd > 5000) {
        cy.log('⚠️ Page load time exceeds 5 seconds')
      }
    })
    
    // Monitor memory usage (if available)
    cy.window().then((win) => {
      if (win.performance.memory) {
        const memory = win.performance.memory
        cy.log(`Used JS Heap: ${(memory.usedJSHeapSize / 1024 / 1024).toFixed(2)}MB`)
        cy.log(`Total JS Heap: ${(memory.totalJSHeapSize / 1024 / 1024).toFixed(2)}MB`)
      }
    })
  })

  it('should test error recovery strategies', () => {
    // Simulate API downtime
    cy.intercept('GET', '/api/critical-data', { statusCode: 503 }).as('apiDown')
    
    cy.visit('/data-dependent-page')
    cy.wait('@apiDown')
    
    // Verify fallback behavior
    cy.dataCy('offline-message').should('be.visible')
    cy.dataCy('cached-data').should('be.visible')
    
    // Test retry mechanism
    cy.intercept('GET', '/api/critical-data', { fixture: 'api-data.json' }).as('apiUp')
    cy.dataCy('retry-button').click()
    cy.wait('@apiUp')
    cy.dataCy('data-content').should('be.visible')
  })

  it('should debug timing issues', () => {
    cy.visit('/timing-test')
    
    // Instead of arbitrary wait
    // cy.wait(3000) ❌
    
    // Wait for specific conditions
    cy.intercept('GET', '/api/async-data').as('getData')
    cy.dataCy('fetch-button').click()
    cy.wait('@getData')
    cy.dataCy('result').should('be.visible')
    
    // Wait for animations to complete
    cy.dataCy('animated-element')
      .should('have.class', 'animating')
      .should('not.have.class', 'animating')
      .should('have.class', 'animation-complete')
  })
})