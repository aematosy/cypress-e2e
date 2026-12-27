import type { LoginCredentials, UserRegistrationData } from './types'

const ALPHANUMERIC = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789'

/**
 * Genera un correo aleatorio con el mismo patrón usado en Serenity (testXXXXXXXX@gmail.com).
 */
export function generateRandomEmail(): string {
  let suffix = ''
  for (let i = 0; i < 8; i++) {
    suffix += ALPHANUMERIC.charAt(Math.floor(Math.random() * ALPHANUMERIC.length))
  }
  return `test${suffix}@gmail.com`
}

/**
 * Si el email viene configurado como "aleatorio" (como en el Scenario Outline original),
 * genera uno dinámico único para evitar colisiones entre ejecuciones.
 */
export function resolveRegistrationEmail(email: string): string {
  return email.trim().toLowerCase() === 'aleatorio' ? generateRandomEmail() : email
}

export function buildRegistrationUser(data: UserRegistrationData): UserRegistrationData {
  return {
    ...data,
    email: resolveRegistrationEmail(data.email),
  }
}

/**
 * Obtiene las credenciales de login desde variables de entorno de Cypress (.env o CLI).
 */
export function getLoginCredentialsFromEnv(): LoginCredentials {
  const email = String(Cypress.env('loginEmail') ?? '').trim()
  const password = String(Cypress.env('loginPassword') ?? '').trim()

  if (!email || !password) {
    throw new Error(
      'Faltan credenciales de login. Define CYPRESS_LOGIN_EMAIL y CYPRESS_LOGIN_PASSWORD en tu .env o mediante --env loginEmail=...,loginPassword=...'
    )
  }

  return { email, password }
}
