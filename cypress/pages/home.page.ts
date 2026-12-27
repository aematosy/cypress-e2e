export const HOME_EXPECTED_TITLE = 'Your Store'

class HomePage {
  visit() {
    cy.visit('/')
  }

  verifyLoaded() {
    cy.title().should('include', HOME_EXPECTED_TITLE)
  }
}

export const homePage = new HomePage()
