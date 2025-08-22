// cypress/support/components/FormComponents.js
// Reusable Form Components

class FormField {
  constructor(selector) {
    this.selector = selector
  }

  get field() { return cy.get(this.selector) }
  get label() { return this.field.find('label') }
  get input() { return this.field.find('input, select, textarea') }
  get error() { return this.field.find('[data-cy="error-message"]') }
  get help() { return this.field.find('[data-cy="help-text"]') }

  fill(value) {
    this.input.clear().type(value)
    return this
  }

  select(value) {
    this.input.select(value)
    return this
  }

  check() {
    this.input.check()
    return this
  }

  uncheck() {
    this.input.uncheck()
    return this
  }

  clear() {
    this.input.clear()
    return this
  }

  // Assertions
  shouldHaveValue(value) {
    this.input.should('have.value', value)
    return this
  }

  shouldShowError(message) {
    this.error.should('be.visible').and('contain', message)
    return this
  }

  shouldBeRequired() {
    this.input.should('have.attr', 'required')
    return this
  }

  shouldBeDisabled() {
    this.input.should('be.disabled')
    return this
  }

  shouldBeEnabled() {
    this.input.should('be.enabled')
    return this
  }
}

class Form {
  constructor(selector) {
    this.selector = selector
  }

  get form() { return cy.get(this.selector) }
  get submitButton() { return this.form.find('[type="submit"]') }
  get resetButton() { return this.form.find('[type="reset"]') }

  getField(fieldName) {
    return new FormField(`[data-cy="${fieldName}-field"]`)
  }

  fillForm(data) {
    Object.keys(data).forEach(key => {
      this.getField(key).fill(data[key])
    })
    return this
  }

  submit() {
    this.submitButton.click()
    return this
  }

  reset() {
    this.resetButton.click()
    return this
  }

  // Assertions
  shouldBeValid() {
    this.form.should('have.class', 'valid')
    return this
  }

  shouldBeInvalid() {
    this.form.should('have.class', 'invalid')
    return this
  }

  shouldHaveErrors(count) {
    this.form.find('[data-cy="error-message"]:visible').should('have.length', count)
    return this
  }
}

export { FormField, Form }