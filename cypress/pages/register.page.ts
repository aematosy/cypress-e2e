class RegisterPage {
  firstNameInput() {
    return cy.get('input[name="firstname"]')
  }

  lastNameInput() {
    return cy.get('input[name="lastname"]')
  }

  emailInput() {
    return cy.get('input[name="email"]')
  }

  telephoneInput() {
    return cy.get('input[name="telephone"]')
  }

  passwordInput() {
    return cy.get('input[name="password"]')
  }

  confirmPasswordInput() {
    return cy.get('input[name="confirm"]')
  }

  privacyPolicyCheckbox() {
    return cy.get('input[name="agree"]')
  }

  continueButton() {
    return cy.get('input[type="submit"][value="Continue"]')
  }

  verifyLoaded() {
    this.firstNameInput().should('be.visible')
    this.continueButton().should('be.visible')
  }
}

export const registerPage = new RegisterPage()
