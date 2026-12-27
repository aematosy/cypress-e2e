import { defineConfig } from 'cypress'
import * as dotenv from 'dotenv'
import mochawesomePlugin from 'cypress-mochawesome-reporter/plugin'
import grepPlugin from '@cypress/grep/src/plugin'

dotenv.config()

interface EnvironmentProfile {
  baseUrl: string
  defaultCommandTimeout: number
  pageLoadTimeout: number
  retries: { runMode: number; openMode: number }
}

const environments: Record<string, EnvironmentProfile> = {
  default: {
    baseUrl: 'https://opencart.abstracta.us/index.php',
    defaultCommandTimeout: 10000,
    pageLoadTimeout: 30000,
    retries: { runMode: 1, openMode: 0 },
  },
  dev: {
    baseUrl: 'https://dev.miapp.com',
    defaultCommandTimeout: 10000,
    pageLoadTimeout: 30000,
    retries: { runMode: 1, openMode: 0 },
  },
  qa: {
    baseUrl: 'https://qa.miapp.com',
    defaultCommandTimeout: 10000,
    pageLoadTimeout: 30000,
    retries: { runMode: 1, openMode: 0 },
  },
  prod: {
    baseUrl: 'https://miapp.com',
    defaultCommandTimeout: 10000,
    pageLoadTimeout: 30000,
    retries: { runMode: 1, openMode: 0 },
  },
  ci: {
    baseUrl: 'https://opencart.abstracta.us/index.php',
    defaultCommandTimeout: 20000,
    pageLoadTimeout: 40000,
    retries: { runMode: 2, openMode: 0 },
  },
}

const selectedEnvName = process.env.CYPRESS_ENV_NAME || 'default'
const activeProfile = environments[selectedEnvName] ?? environments.default
const resolvedBaseUrl = process.env.CYPRESS_BASE_URL || activeProfile.baseUrl

export default defineConfig({
  reporter: 'cypress-mochawesome-reporter',
  reporterOptions: {
    reportDir: 'reports/html',
    charts: true,
    reportPageTitle: 'OpenCart E2E - Cypress Report',
    embeddedScreenshots: true,
    inlineAssets: true,
    saveAllAttempts: false,
    overwrite: true,
    html: true,
    json: true,
  },
  e2e: {
    baseUrl: resolvedBaseUrl,
    specPattern: 'cypress/e2e/**/*.cy.ts',
    supportFile: 'cypress/support/e2e.ts',
    fixturesFolder: 'cypress/fixtures',
    downloadsFolder: 'cypress/downloads',
    screenshotsFolder: 'cypress/screenshots',
    videosFolder: 'cypress/videos',
    viewportWidth: 1280,
    viewportHeight: 800,
    defaultCommandTimeout: activeProfile.defaultCommandTimeout,
    pageLoadTimeout: activeProfile.pageLoadTimeout,
    requestTimeout: 15000,
    responseTimeout: 15000,
    retries: activeProfile.retries,
    screenshotOnRunFailure: true,
    video: false,
    chromeWebSecurity: false,
    env: {
      envName: selectedEnvName,
      grepFilterSpecs: true,
      grepOmitFiltered: true,
      loginEmail: process.env.CYPRESS_LOGIN_EMAIL || '',
      loginPassword: process.env.CYPRESS_LOGIN_PASSWORD || '',
    },
    setupNodeEvents(on, config) {
      const envOverride = (config.env?.envName as string | undefined) || selectedEnvName
      const profile = environments[envOverride] ?? activeProfile

      if (!process.env.CYPRESS_BASE_URL) {
        config.baseUrl = profile.baseUrl
      }
      config.defaultCommandTimeout = profile.defaultCommandTimeout
      config.pageLoadTimeout = profile.pageLoadTimeout
      config.retries = profile.retries

      mochawesomePlugin(on)
      grepPlugin(config)

      return config
    },
  },
})
