declare module 'cypress-mochawesome-reporter/plugin' {
  const plugin: (on: Cypress.PluginEvents) => void
  export default plugin
}

declare module '@cypress/grep/src/plugin' {
  const plugin: (config: Cypress.PluginConfigOptions) => Cypress.PluginConfigOptions
  export default plugin
}

declare module '@cypress/grep/src/support' {
  const registerCypressGrep: () => void
  export default registerCypressGrep
}
