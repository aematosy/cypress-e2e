export const REGISTER_SUCCESS_MESSAGE =
  'Congratulations! Your new account has been successfully created!'

class RegisterSuccessPage {
  successMessage() {
    return cy.contains('p', REGISTER_SUCCESS_MESSAGE)
  }

  verifyRegistrationCompleted() {
    this.successMessage().should('be.visible')
  }
}

export const registerSuccessPage = new RegisterSuccessPage()
