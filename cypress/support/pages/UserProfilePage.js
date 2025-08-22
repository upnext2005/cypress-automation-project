// cypress/support/pages/UserProfilePage.js
// User Profile Page Object Model

class UserProfilePage {
  get firstNameInput() { return cy.get('[data-cy="firstName"]') }
  get lastNameInput() { return cy.get('[data-cy="lastName"]') }
  get emailInput() { return cy.get('[data-cy="email"]') }
  get phoneInput() { return cy.get('[data-cy="phone"]') }
  get saveButton() { return cy.get('[data-cy="save-button"]') }
  get cancelButton() { return cy.get('[data-cy="cancel-button"]') }
  get successMessage() { return cy.get('[data-cy="success-message"]') }
  get avatarUpload() { return cy.get('[data-cy="avatar-upload"]') }
  get deleteAccountButton() { return cy.get('[data-cy="delete-account"]') }

  visit() {
    cy.visit('/profile')
    return this
  }

  fillForm(userData) {
    if (userData.firstName) {
      this.firstNameInput.clear().type(userData.firstName)
    }
    if (userData.lastName) {
      this.lastNameInput.clear().type(userData.lastName)
    }
    if (userData.email) {
      this.emailInput.clear().type(userData.email)
    }
    if (userData.phone) {
      this.phoneInput.clear().type(userData.phone)
    }
    return this
  }

  updateProfile(userData) {
    this.fillForm(userData)
    this.save()
    return this
  }

  uploadAvatar(imagePath) {
    this.avatarUpload.selectFile(imagePath)
    return this
  }

  save() {
    this.saveButton.click()
    return this
  }

  cancel() {
    this.cancelButton.click()
    return this
  }

  deleteAccount() {
    this.deleteAccountButton.click()
    return this
  }

  // Assertions
  shouldShowSuccess() {
    this.successMessage.should('be.visible')
    return this
  }

  shouldHaveValues(userData) {
    if (userData.firstName) {
      this.firstNameInput.should('have.value', userData.firstName)
    }
    if (userData.lastName) {
      this.lastNameInput.should('have.value', userData.lastName)
    }
    if (userData.email) {
      this.emailInput.should('have.value', userData.email)
    }
    return this
  }

  getCurrentFormData() {
    const formData = {}
    
    this.firstNameInput.invoke('val').then(val => formData.firstName = val)
    this.lastNameInput.invoke('val').then(val => formData.lastName = val)
    this.emailInput.invoke('val').then(val => formData.email = val)
    this.phoneInput.invoke('val').then(val => formData.phone = val)
    
    return cy.wrap(formData)
  }
}

export default UserProfilePage