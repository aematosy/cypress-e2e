class AccountPage {
  heading() {
    return cy.contains('h2', 'My Account')
  }

  verifyVisible() {
    this.heading().should('be.visible')
  }
}

export const accountPage = new AccountPage()
