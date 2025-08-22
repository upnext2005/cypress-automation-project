const { defineConfig } = require('cypress')

module.exports = defineConfig({
  e2e: {
    // Base URL for cy.visit() commands
    baseUrl: 'http://localhost:3000',
    
    // Test file patterns
    specPattern: 'cypress/e2e/**/*.{js,jsx,ts,tsx}',
    
    // Viewport dimensions
    viewportWidth: 1280,
    viewportHeight: 720,
    
    // Timeouts
    defaultCommandTimeout: 10000,
    pageLoadTimeout: 30000,
    requestTimeout: 15000,
    responseTimeout: 15000,
    
    // Video recording
    video: true,
    videoCompression: 32,
    videosFolder: 'cypress/videos',
    
    // Screenshots
    screenshotOnRunFailure: true,
    screenshotsFolder: 'cypress/screenshots',
    
    // Test isolation
    testIsolation: true,
    
    // Reporter configuration
    reporter: 'mochawesome',
    reporterOptions: {
      reportDir: 'cypress/reports',
      overwrite: false,
      html: false,
      json: true,
      timestamp: 'mmddyyyy_HHMMss'
    },
    
    // Environment variables
    env: {
      apiUrl: 'http://localhost:3001/api',
      username: 'testuser',
      password: 'testpass',
      environment: 'development'
    },
    
    // Node event setup
    setupNodeEvents(on, config) {
      // Database tasks
      on('task', {
        'db:seed': () => {
          // Seed database with test data
          console.log('Seeding database with test data...')
          return null
        },
        'db:cleanup': () => {
          // Clean up test data
          console.log('Cleaning up test data...')
          return null
        },
        'db:find': ({ table, ...query }) => {
          // Find record in database
          console.log(`Finding in ${table}:`, query)
          // Mock database response
          return { id: 1, ...query }
        }
      })
      
      // Environment-specific configuration
      if (config.env.environment === 'staging') {
        config.baseUrl = 'https://staging.example.com'
        config.env.apiUrl = 'https://api.staging.example.com'
      } else if (config.env.environment === 'production') {
        config.baseUrl = 'https://example.com'
        config.env.apiUrl = 'https://api.example.com'
      }
      
      return config
    }
  },
  
  component: {
    devServer: {
      framework: 'react',
      bundler: 'vite'
    }
  }
})