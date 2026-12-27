import { goToLogin, login, openHome } from '../flows/auth.flow'
import { accountPage } from '../pages/account.page'
import type { LoginCredentials } from '../utils/types'

declare global {
  namespace Cypress {
    interface Chainable {
      /**
       * Inicia sesión reutilizando la sesión de navegador con cy.session()
       * para evitar repetir el flujo de login por UI en escenarios que solo requieren estar autenticados.
       */
      loginWithSession(credentials: LoginCredentials): Chainable<void>
    }
  }
}

Cypress.Commands.add('loginWithSession', (credentials: LoginCredentials) => {
  cy.session(
    ['opencart-session', credentials.email],
    () => {
      openHome()
      goToLogin()
      login(credentials)
      accountPage.verifyVisible()
    },
    {
      cacheAcrossSpecs: true,
    }
  )
})
