import { goToRegister, openHome, registerUser } from '../flows/auth.flow'
import { registerSuccessPage } from '../pages/registerSuccess.page'
import type { UserRegistrationData } from '../utils/types'

/**
 * Migración de: src/test/resources/features/registrarUsuario.feature
 * Tags originales: @NuevoUsuario
 */
describe('Registro de nuevo usuario en OpenCart', { tags: ['@NuevoUsuario', '@regression'] }, () => {
  beforeEach(() => {
    cy.fixture<UserRegistrationData[]>('registration.json').as('registrationData')
    openHome()
    goToRegister()
  })

  it('permite registrar un nuevo usuario con email aleatorio y muestra confirmación', () => {
    cy.get<UserRegistrationData[]>('@registrationData').then((users) => {
      const userTemplate = users[0]

      cy.intercept('POST', '**/index.php?route=account/register*').as('registerRequest')

      registerUser(userTemplate)

      cy.wait('@registerRequest').its('response.statusCode').should('be.oneOf', [200, 302])
      registerSuccessPage.verifyRegistrationCompleted()
    })
  })
})
