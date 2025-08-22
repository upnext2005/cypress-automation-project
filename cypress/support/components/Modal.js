// cypress/support/components/Modal.js
// Reusable Modal Component

class Modal {
  constructor(selector = '[data-cy="modal"]') {
    this.selector = selector
  }

  get modal() { return cy.get(this.selector) }
  get title() { return this.modal.find('[data-cy="modal-title"]') }
  get content() { return this.modal.find('[data-cy="modal-content"]') }
  get closeButton() { return this.modal.find('[data-cy="modal-close"]') }
  get confirmButton() { return this.modal.find('[data-cy="modal-confirm"]') }
  get cancelButton() { return this.modal.find('[data-cy="modal-cancel"]') }
  get overlay() { return this.modal.find('[data-cy="modal-overlay"]') }

  // Actions
  confirm() {
    this.confirmButton.click()
    return this
  }

  cancel() {
    this.cancelButton.click()
    return this
  }

  close() {
    this.closeButton.click()
    return this
  }

  clickOutside() {
    this.overlay.click({ force: true })
    return this
  }

  pressEscape() {
    cy.get('body').type('{esc}')
    return this
  }

  // Assertions
  shouldBeVisible() {
    this.modal.should('be.visible')
    return this
  }

  shouldNotExist() {
    this.modal.should('not.exist')
    return this
  }

  shouldHaveTitle(title) {
    this.title.should('contain', title)
    return this
  }

  shouldHaveContent(content) {
    this.content.should('contain', content)
    return this
  }

  waitForClose() {
    this.modal.should('not.exist')
    return this
  }

  waitForOpen() {
    this.modal.should('be.visible')
    return this
  }
}

export default Modal