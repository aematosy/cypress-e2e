import { accountMenu } from '../components/accountMenu.component'
import { homePage } from '../pages/home.page'
import { loginPage } from '../pages/login.page'
import { registerPage } from '../pages/register.page'
import { buildRegistrationUser } from '../utils/testData'
import type { LoginCredentials, UserRegistrationData } from '../utils/types'

/**
 * Abre la página principal de OpenCart y verifica que cargó correctamente.
 * Equivale a la tarea Serenity OpenWeb + validación de NavegacionSteps.
 */
export function openHome(): void {
  homePage.visit()
  homePage.verifyLoaded()
}

/**
 * Navega al formulario de inicio de sesión desde el menú "My Account".
 * Equivale a AbrirLoginDesdeMiCuenta.
 */
export function goToLogin(): void {
  accountMenu.goToLogin()
  loginPage.verifyLoaded()
}

/**
 * Completa el formulario de login y confirma el inicio de sesión.
 * Equivale a IngresarCredenciales + ConfirmarLogin.
 */
export function login(credentials: LoginCredentials): void {
  loginPage.emailInput().clear().type(credentials.email)
  loginPage.passwordInput().clear().type(credentials.password, { log: false })
  loginPage.loginButton().click()
}

/**
 * Navega al formulario de registro desde el menú "My Account".
 * Equivale a RegistrarUsuarioOpenCart.
 */
export function goToRegister(): void {
  accountMenu.goToRegister()
  registerPage.verifyLoaded()
}

/**
 * Completa los datos del formulario de registro, acepta las políticas de privacidad y continúa.
 * Equivale a IngresarDatosUsuario + FinalizarRegistro.
 */
export function fillRegistrationForm(userData: UserRegistrationData): UserRegistrationData {
  const user = buildRegistrationUser(userData)

  registerPage.firstNameInput().clear().type(user.firstName)
  registerPage.lastNameInput().clear().type(user.lastName)
  registerPage.emailInput().clear().type(user.email)
  registerPage.telephoneInput().clear().type(user.telephone)
  registerPage.passwordInput().clear().type(user.password, { log: false })
  registerPage.confirmPasswordInput().clear().type(user.password, { log: false })
  registerPage.privacyPolicyCheckbox().check()

  return user
}

export function submitRegistration(): void {
  registerPage.continueButton().click()
}

export function registerUser(userData: UserRegistrationData): UserRegistrationData {
  const user = fillRegistrationForm(userData)
  submitRegistration()
  return user
}
