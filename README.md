# 🚀 Cypress Test Automation - Complete Project

<div align="center">

![Cypress Logo](https://docs.cypress.io/img/logo/cypress-logo-dark.png)

**A comprehensive Cypress test automation project with 50+ examples**

![Node.js](https://img.shields.io/badge/Node.js-18+-green)
![Cypress](https://img.shields.io/badge/Cypress-13.6+-brightgreen)
![GitHub Actions](https://img.shields.io/badge/CI%2FCD-GitHub%20Actions-blue)
![Docker](https://img.shields.io/badge/Docker-Ready-2496ED)

*Based on "Cypress Test Automation - A Beginner's Complete Reference" (50 Pages)*

</div>

---

## 📚 Table of Contents

- [🎯 Overview](#-overview)
- [✨ Features](#-features)
- [🛠️ Quick Start](#%EF%B8%8F-quick-start)
- [📁 Project Structure](#-project-structure)
- [🧪 Test Categories](#-test-categories)
- [🎨 Page Object Model](#-page-object-model)
- [⚙️ Configuration](#%EF%B8%8F-configuration)
- [🚀 Running Tests](#-running-tests)
- [🐳 Docker Support](#-docker-support)
- [📊 CI/CD Integration](#-cicd-integration)
- [📈 Best Practices](#-best-practices)
- [🔧 Troubleshooting](#-troubleshooting)
- [🤝 Contributing](#-contributing)

---

## 🎯 Overview

This repository contains a complete Cypress test automation project extracted from a comprehensive 50-page guide. It includes real-world examples, best practices, and advanced patterns for modern web testing.

### What's Included

- **50+ Test Examples** - Covering all aspects of Cypress testing
- **Page Object Model** - Scalable test architecture
- **Custom Commands** - Reusable test utilities
- **CI/CD Ready** - GitHub Actions, Docker, Jenkins support
- **Multiple Environments** - Development, staging, production configs
- **Performance Testing** - Lighthouse integration
- **Accessibility Testing** - A11y compliance checks
- **API Testing** - Backend service validation
- **Visual Testing** - Screenshot and video capture

---

## ✨ Features

### 🎭 Test Types
- **E2E Testing** - Full user journey validation
- **API Testing** - Backend service verification
- **Component Testing** - Individual component validation
- **Visual Regression** - UI consistency checks
- **Performance Testing** - Load time and metrics
- **Accessibility Testing** - WCAG compliance

### 🏗️ Architecture Patterns
- **Page Object Model** - Maintainable test structure
- **Custom Commands** - Reusable test actions
- **Fixtures & Test Data** - Centralized data management
- **Utilities & Helpers** - Common test functions

### 🔄 DevOps Integration
- **GitHub Actions** - Automated CI/CD pipelines
- **Docker** - Containerized test execution
- **Multi-browser Testing** - Chrome, Firefox, Edge
- **Parallel Execution** - Faster test runs
- **Test Reporting** - Detailed HTML reports

---

## 🛠️ Quick Start

### Prerequisites

- **Node.js** 18+ 
- **npm** 8+ or **yarn** 1.22+
- **Git** (for cloning)

### Installation

```bash
# Clone the repository
git clone https://github.com/your-username/cypress-automation-project.git
cd cypress-automation-project

# Install dependencies
npm install

# Verify Cypress installation
npx cypress verify

# Open Cypress Test Runner
npm run cy:open
```

### Run Your First Test

```bash
# Run all tests headlessly
npm run cy:run

# Run tests in specific browser
npm run cy:run:chrome
npm run cy:run:firefox
npm run cy:run:edge

# Run tests with live reload
npm run cy:open
```

---

## 📁 Project Structure

```
cypress-automation-project/
├── 📁 cypress/
│   ├── 📁 e2e/                    # Test specifications
│   │   ├── 📁 auth/               # Authentication tests
│   │   ├── 📁 api/                # API testing
│   │   ├── 📁 forms/              # Form interactions
│   │   ├── 📁 shopping/           # E-commerce flows
│   │   └── 📁 integration/        # Advanced patterns
│   ├── 📁 fixtures/               # Test data
│   │   ├── 📁 api-responses/      # Mock API data
│   │   └── 📁 test-data/          # User/product data
│   ├── 📁 support/                # Reusable code
│   │   ├── 📁 pages/              # Page Object Models
│   │   ├── 📁 components/         # Reusable components
│   │   ├── 📁 utils/              # Helper functions
│   │   ├── 📄 commands.js         # Custom commands
│   │   └── 📄 e2e.js             # Global setup
│   └── 📁 config/                 # Environment configs
├── 📁 .github/workflows/          # CI/CD pipelines
├── 📄 cypress.config.js           # Main configuration
├── 📄 package.json               # Dependencies & scripts
├── 📄 docker-compose.yml         # Container setup
└── 📄 README.md                  # This file
```

---

## 🧪 Test Categories

### 🔐 Authentication Tests
**Location**: `cypress/e2e/auth/`

- **Login Flow** - Valid/invalid credentials, session management
- **Registration** - User signup, validation, email confirmation
- **Password Reset** - Forgot password, reset flow

```javascript
// Example: Login test
cy.visit('/login')
cy.get('[data-cy="email"]').type('user@example.com')
cy.get('[data-cy="password"]').type('password123')
cy.get('[data-cy="login-button"]').click()
cy.url().should('include', '/dashboard')
```

### 🛒 Shopping & E-commerce
**Location**: `cypress/e2e/shopping/`

- **Product Catalog** - Search, filter, pagination
- **Cart Management** - Add, remove, quantity updates
- **Checkout Process** - Payment, shipping, confirmation

### 📝 Form Testing
**Location**: `cypress/e2e/forms/`

- **Input Validation** - Required fields, format validation
- **File Upload** - Single/multiple files, drag & drop
- **Dynamic Forms** - Conditional fields, real-time validation

### 🔗 API Testing
**Location**: `cypress/e2e/api/`

- **REST API** - CRUD operations, authentication
- **Network Stubbing** - Mock responses, error handling
- **Data Validation** - Response structure, error codes

### 🎯 Advanced Patterns
**Location**: `cypress/e2e/integration/`

- **Responsive Testing** - Multiple viewport sizes
- **Performance Monitoring** - Load times, metrics
- **Database Operations** - Seed, cleanup, validation
- **Debugging Techniques** - Console logs, screenshots

---

## 🎨 Page Object Model

### Example: Login Page Object

```javascript
// cypress/support/pages/LoginPage.js
class LoginPage {
  get emailInput() { return cy.get('[data-cy="email"]') }
  get passwordInput() { return cy.get('[data-cy="password"]') }
  get loginButton() { return cy.get('[data-cy="login-button"]') }

  visit() {
    cy.visit('/login')
    return this
  }

  login(email, password) {
    this.emailInput.type(email)
    this.passwordInput.type(password)
    this.loginButton.click()
    return this
  }

  shouldRedirectToDashboard() {
    cy.url().should('include', '/dashboard')
    return this
  }
}

export default LoginPage
```

### Usage in Tests

```javascript
import LoginPage from '../support/pages/LoginPage'

describe('Login Tests', () => {
  const loginPage = new LoginPage()

  it('should login successfully', () => {
    loginPage
      .visit()
      .login('user@example.com', 'password123')
      .shouldRedirectToDashboard()
  })
})
```

---

## ⚙️ Configuration

### Environment-Specific Configs

```javascript
// cypress.config.js
module.exports = defineConfig({
  e2e: {
    baseUrl: process.env.CYPRESS_BASE_URL || 'http://localhost:3000',
    env: {
      apiUrl: process.env.API_URL || 'http://localhost:3001/api',
      environment: 'development'
    }
  }
})
```

### Custom Commands

```javascript
// cypress/support/commands.js
Cypress.Commands.add('login', (email, password) => {
  cy.session([email, password], () => {
    cy.visit('/login')
    cy.get('[data-cy="email"]').type(email)
    cy.get('[data-cy="password"]').type(password)
    cy.get('[data-cy="login-button"]').click()
  })
})

Cypress.Commands.add('dataCy', (selector) => {
  return cy.get(`[data-cy="${selector}"]`)
})
```

---

## 🚀 Running Tests

### Local Development

```bash
# Interactive mode (recommended for development)
npm run cy:open

# Headless mode
npm run cy:run

# Specific browser
npm run cy:run:chrome
npm run cy:run:firefox

# With recording (requires Cypress Dashboard)
npm run cy:run:record
```

### Environment-Specific

```bash
# Staging environment
npm run test:staging

# Production environment
npm run test:production

# CI environment
CYPRESS_ENVIRONMENT=ci npm run cy:run
```

### Test Reports

```bash
# Generate combined report
npm run test:full

# Individual steps
npm run cy:run
npm run report:merge
npm run report:generate
```

---

## 🐳 Docker Support

### Quick Start with Docker

```bash
# Build and run tests
docker-compose up --build cypress

# Interactive mode (requires X11 forwarding)
docker-compose up cypress-open

# Full environment with app and database
docker-compose up
```

### Docker Commands

```bash
# Build Cypress image
docker build -t cypress-automation .

# Run tests in container
docker run --rm -v $(pwd)/cypress/videos:/app/cypress/videos cypress-automation

# Run specific test
docker run --rm cypress-automation npx cypress run --spec "cypress/e2e/auth/login.cy.js"
```

---

## 📊 CI/CD Integration

### GitHub Actions

The project includes comprehensive GitHub Actions workflows:

- **Multi-browser testing** (Chrome, Firefox, Edge)
- **Parallel test execution**
- **Artifact collection** (videos, screenshots, reports)
- **Performance testing** with Lighthouse
- **Environment-specific deployments**

### Key Features

- ✅ **Automated testing** on push/PR
- ✅ **Parallel execution** for faster results
- ✅ **Multi-node.js versions** (18, 20)
- ✅ **Test reports** and artifacts
- ✅ **Performance monitoring**
- ✅ **Slack/Teams notifications**

### Jenkins Integration

Pipeline examples included for:
- Build and test stages
- Artifact archiving
- Email notifications
- Multi-environment deployments

---

## 📈 Best Practices

### ✅ Selector Strategy

```javascript
// ✅ Best: Data attributes
cy.get('[data-cy="submit-button"]')

// ✅ Good: Stable attributes
cy.get('[aria-label="Close dialog"]')

// ❌ Avoid: Brittle selectors
cy.get('.btn-primary')  // Classes change
cy.get('button').eq(2)  // Position dependent
```

### ✅ Test Organization

```javascript
// ✅ Descriptive test names
describe('User Registration Flow', () => {
  it('should create account with valid email and password', () => {})
  it('should show validation errors for invalid email format', () => {})
})

// ✅ Proper setup and cleanup
beforeEach(() => {
  cy.login('user@example.com', 'password')
})

afterEach(() => {
  cy.clearAllStorage()
})
```

### ✅ Waiting Strategies

```javascript
// ✅ Wait for specific conditions
cy.get('[data-cy="loading"]').should('not.exist')
cy.get('[data-cy="data-table"]').should('contain', 'data')

// ✅ Intercept network requests
cy.intercept('GET', '/api/users').as('getUsers')
cy.wait('@getUsers')

// ❌ Avoid arbitrary waits
cy.wait(3000) // Don't do this
```

---

## 🔧 Troubleshooting

### Common Issues

#### Element Not Found
```javascript
// Problem: Element doesn't exist yet
cy.get('[data-cy="dynamic-content"]').click()

// Solution: Wait with timeout
cy.get('[data-cy="dynamic-content"]', { timeout: 10000 }).click()

// Solution: Wait for condition
cy.get('[data-cy="loading"]').should('not.exist')
cy.get('[data-cy="dynamic-content"]').click()
```

#### Timing Issues
```javascript
// Problem: Flaky tests due to timing
cy.wait(3000)  // ❌
cy.get('[data-cy="result"]').should('be.visible')

// Solution: Wait for network request
cy.intercept('GET', '/api/data').as('getData')
cy.get('[data-cy="fetch-button"]').click()
cy.wait('@getData')
cy.get('[data-cy="result"]').should('be.visible')
```

#### Network Request Issues
```javascript
// Solution: Stub unreliable external APIs
beforeEach(() => {
  cy.intercept('GET', 'https://external-api.com/**', {
    statusCode: 200,
    body: { data: 'mocked response' }
  })
})
```

### Debug Commands

```javascript
// Pause test execution
cy.pause()

// Take screenshots
cy.screenshot('debug-point')

// Debug specific elements
cy.get('[data-cy="element"]').debug()

// Log values
cy.get('[data-cy="username"]').then($el => {
  cy.log('Username:', $el.text())
})
```

### Performance Issues

```javascript
// Monitor test performance
cy.measurePerformance(() => {
  cy.visit('/heavy-page')
  cy.get('[data-cy="content"]').should('be.visible')
})

// Check for slow tests
afterEach(() => {
  cy.window().then((win) => {
    const duration = win.performance.now()
    if (duration > 10000) {
      cy.log(`⚠️ Slow test: ${duration}ms`)
    }
  })
})
```

---

## 🎓 Learning Resources

### Documentation
- [Official Cypress Docs](https://docs.cypress.io/)
- [Cypress API Reference](https://docs.cypress.io/api/table-of-contents)
- [Best Practices Guide](https://docs.cypress.io/guides/references/best-practices)

### Community
- [Cypress Discord](https://discord.gg/cypress)
- [Cypress GitHub](https://github.com/cypress-io/cypress)
- [Stack Overflow](https://stackoverflow.com/questions/tagged/cypress)

### Courses & Tutorials
- [Cypress Real World App](https://github.com/cypress-io/cypress-realworld-app)
- [Cypress Examples](https://github.com/cypress-io/cypress-example-kitchensink)

---

## 🤝 Contributing

1. **Fork** the repository
2. **Create** a feature branch (`git checkout -b feature/amazing-feature`)
3. **Commit** your changes (`git commit -m 'Add amazing feature'`)
4. **Push** to the branch (`git push origin feature/amazing-feature`)
5. **Open** a Pull Request

### Development Guidelines

- Follow existing code style and patterns
- Add tests for new features
- Update documentation for changes
- Use descriptive commit messages
- Keep PRs focused and small

---

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

## 🙋‍♀️ Support

If you have questions or need help:

- 📧 Email: support@example.com
- 💬 Discord: [Join our community](https://discord.gg/example)
- 🐛 Issues: [GitHub Issues](https://github.com/your-username/cypress-automation-project/issues)

---

<div align="center">

**Made with ❤️ by UpNext**

*Based on "Cypress Test Automation - A Beginner's Complete Reference"*

[⭐ Star this repo](https://github.com/your-username/cypress-automation-project) if you find it helpful!

</div>