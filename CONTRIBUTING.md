# Contributing to Cypress Automation Project

We love your input! We want to make contributing to the Cypress Automation Project as easy and transparent as possible, whether it's:

- Reporting a bug
- Discussing the current state of the code
- Submitting a fix
- Proposing new features
- Becoming a maintainer

## Development Process

We use GitHub to host code, to track issues and feature requests, as well as accept pull requests.

## Pull Requests

Pull requests are the best way to propose changes to the codebase. We actively welcome your pull requests:

1. Fork the repo and create your branch from `main`.
2. If you've added code that should be tested, add tests.
3. If you've changed APIs, update the documentation.
4. Ensure the test suite passes.
5. Make sure your code lints.
6. Issue that pull request!

## Code Style

### JavaScript Style Guide

- Use 2 spaces for indentation
- Use semicolons
- Use single quotes for strings
- Use meaningful variable names
- Add comments for complex logic

### Test Naming Conventions

```javascript
// ✅ Good
describe('User Authentication', () => {
  it('should login with valid credentials', () => {}
  it('should show error for invalid email format', () => {}
})

// ❌ Bad
describe('Login', () => {
  it('works', () => {})
  it('test 2', () => {})
})
```

### File Organization

- Test files: `*.cy.js`
- Page objects: `*Page.js`
- Components: `*Component.js`
- Utilities: `*-helpers.js`

## Adding New Tests

### 1. Identify the Category

Determine which category your test belongs to:
- Authentication (`cypress/e2e/auth/`)
- API Testing (`cypress/e2e/api/`)
- Forms (`cypress/e2e/forms/`)
- Shopping (`cypress/e2e/shopping/`)
- Integration (`cypress/e2e/integration/`)

### 2. Create Test File

```javascript
// cypress/e2e/category/feature-name.cy.js
describe('Feature Name', () => {
  beforeEach(() => {
    // Setup code
  })

  it('should do something specific', () => {
    // Test implementation
  })

  afterEach(() => {
    // Cleanup code
  })
})
```

### 3. Add Page Object (if needed)

```javascript
// cypress/support/pages/NewPage.js
class NewPage {
  get element() { return cy.get('[data-cy="element"]') }

  visit() {
    cy.visit('/new-page')
    return this
  }

  performAction() {
    this.element.click()
    return this
  }
}

export default NewPage
```

### 4. Update Documentation

Add examples to the appropriate section in `README.md`.

## Adding Custom Commands

```javascript
// cypress/support/commands.js
Cypress.Commands.add('newCommand', (param1, param2) => {
  // Implementation
})

// In tests
cy.newCommand('value1', 'value2')
```

## Testing Your Changes

Before submitting:

```bash
# Run all tests
npm run cy:run

# Run specific category
npm run cy:run -- --spec "cypress/e2e/auth/**/*"

# Run in different browsers
npm run cy:run:chrome
npm run cy:run:firefox

# Generate reports
npm run test:full
```

## Reporting Bugs

We use GitHub issues to track public bugs. Report a bug by opening a new issue.

**Great Bug Reports** tend to have:

- A quick summary and/or background
- Steps to reproduce
- What you expected would happen
- What actually happens
- Notes (possibly including why you think this might be happening)

## Feature Requests

Feature requests are welcome. But take a moment to find out whether your idea fits with the scope and aims of the project.

## License

By contributing, you agree that your contributions will be licensed under the MIT License.