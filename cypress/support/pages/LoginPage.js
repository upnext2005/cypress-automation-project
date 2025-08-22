// cypress/support/pages/LoginPage.js
// Login Page Object Model

class LoginPage {
  // Element selectors
  get emailInput() { return cy.get('[data-cy="email"]') }
  get passwordInput() { return cy.get('[data-cy="password"]') }
  get loginButton() { return cy.get('[data-cy="login-button"]') }
  get errorMessage() { return cy.get('[data-cy="error-message"]') }
  get rememberMeCheckbox() { return cy.get('[data-cy="remember-me"]') }
  get forgotPasswordLink() { return cy.get('[data-cy="forgot-password"]') }

  // Page actions
  visit() {
    cy.visit('/login')
    return this
  }

  fillEmail(email) {
    this.emailInput.clear().type(email)
    return this
  }

  fillPassword(password) {
    this.passwordInput.clear().type(password)
    return this
  }

  clickLogin() {
    this.loginButton.click()
    return this
  }

  checkRememberMe() {
    this.rememberMeCheckbox.check()
    return this
  }

  clickForgotPassword() {
    this.forgotPasswordLink.click()
    return this
  }

  login(email, password) {
    this.fillEmail(email)
    this.fillPassword(password)
    this.clickLogin()
    return this
  }

  loginWithRememberMe(email, password) {
    this.fillEmail(email)
    this.fillPassword(password)
    this.checkRememberMe()
    this.clickLogin()
    return this
  }

  // Assertions
  shouldShowError(message) {
    this.errorMessage.should('be.visible').and('contain', message)
    return this
  }

  shouldRedirectToDashboard() {
    cy.url().should('include', '/dashboard')
    return this
  }

  shouldBeVisible() {
    this.emailInput.should('be.visible')
    this.passwordInput.should('be.visible')
    this.loginButton.should('be.visible')
    return this
  }
}

export default LoginPage