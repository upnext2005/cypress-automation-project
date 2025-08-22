// cypress/support/pages/DashboardPage.js
// Dashboard Page Object Model

class DashboardPage {
  get userMenu() { return cy.get('[data-cy="user-menu"]') }
  get profileLink() { return cy.get('[data-cy="profile-link"]') }
  get logoutLink() { return cy.get('[data-cy="logout-link"]') }
  get welcomeMessage() { return cy.get('[data-cy="welcome-message"]') }
  get notificationBell() { return cy.get('[data-cy="notifications"]') }
  get sidebarMenu() { return cy.get('[data-cy="sidebar-menu"]') }
  get mainContent() { return cy.get('[data-cy="main-content"]') }

  visit() {
    cy.visit('/dashboard')
    return this
  }

  openUserMenu() {
    this.userMenu.click()
    return this
  }

  goToProfile() {
    this.openUserMenu()
    this.profileLink.click()
    return this
  }

  logout() {
    this.openUserMenu()
    this.logoutLink.click()
    return this
  }

  clickNotifications() {
    this.notificationBell.click()
    return this
  }

  navigateToSection(sectionName) {
    this.sidebarMenu.contains(sectionName).click()
    return this
  }

  // Assertions
  shouldDisplayWelcomeMessage(username) {
    this.welcomeMessage.should('contain', `Welcome, ${username}`)
    return this
  }

  shouldHaveNotifications(count) {
    if (count > 0) {
      this.notificationBell.should('have.class', 'has-notifications')
      this.notificationBell.find('.count').should('contain', count)
    } else {
      this.notificationBell.should('not.have.class', 'has-notifications')
    }
    return this
  }

  shouldBeVisible() {
    this.welcomeMessage.should('be.visible')
    this.userMenu.should('be.visible')
    this.sidebarMenu.should('be.visible')
    return this
  }
}

export default DashboardPage