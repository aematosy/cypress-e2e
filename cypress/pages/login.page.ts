class LoginPage {
  emailInput() {
    return cy.get('#input-email')
  }

  passwordInput() {
    return cy.get('#input-password')
  }

  loginButton() {
    return cy.get('input[type="submit"][value="Login"]')
  }

  verifyLoaded() {
    this.emailInput().should('be.visible')
    this.passwordInput().should('be.visible')
    this.loginButton().should('be.visible')
  }
}

export const loginPage = new LoginPage()
