/**
 * Componente reutilizable del menú desplegable "My Account" en el header de OpenCart.
 * Reemplaza los targets de navegación de OpenCartHomePage y SeleccionarOpcionDeMiCuenta.
 */
class AccountMenuComponent {
  toggleButton() {
    return cy.get('a[title="My Account"].dropdown-toggle')
  }

  dropdownMenu() {
    return cy.get('ul.dropdown-menu-right')
  }

  registerLink() {
    return cy.contains('ul.dropdown-menu-right a', 'Register')
  }

  loginLink() {
    return cy.contains('ul.dropdown-menu-right a', 'Login')
  }

  open() {
    this.toggleButton().should('be.visible').click()
    this.dropdownMenu().should('be.visible')
  }

  goToLogin() {
    this.open()
    this.loginLink().should('be.visible').click()
  }

  goToRegister() {
    this.open()
    this.registerLink().should('be.visible').click()
  }
}

export const accountMenu = new AccountMenuComponent()
