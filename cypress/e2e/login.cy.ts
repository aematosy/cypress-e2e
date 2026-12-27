import { goToLogin, login, openHome } from '../flows/auth.flow'
import { accountPage } from '../pages/account.page'
import { getLoginCredentialsFromEnv } from '../utils/testData'

/**
 * Migración de: src/test/resources/features/loginOpenCart.feature
 * Tags originales: @Login
 */
describe('Login en OpenCart', { tags: ['@Login', '@smoke', '@regression'] }, () => {
  beforeEach(() => {
    openHome()
    goToLogin()
  })

  it('permite iniciar sesión con credenciales válidas y visualiza Mi Cuenta', () => {
    const credentials = getLoginCredentialsFromEnv()

    cy.intercept('POST', '**/index.php?route=account/login*').as('loginRequest')

    login(credentials)

    cy.wait('@loginRequest').its('response.statusCode').should('be.oneOf', [200, 302])
    accountPage.verifyVisible()
  })
})
