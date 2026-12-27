# OpenCart E2E Automation — Cypress + TypeScript

![Cypress](https://img.shields.io/badge/Cypress-14.x-17202C?style=for-the-badge&logo=cypress&logoColor=69D3A7)
![TypeScript](https://img.shields.io/badge/TypeScript-5.7-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![Node.js](https://img.shields.io/badge/Node.js-18%2B-339933?style=for-the-badge&logo=node.js&logoColor=white)
![Mochawesome](https://img.shields.io/badge/Report-Mochawesome%20HTML-FF6C37?style=for-the-badge)

Suite de automatización de pruebas **End-to-End (E2E)** para **OpenCart** desarrollada con **Cypress puro**, **TypeScript estricto** y **Node.js**, migrada desde una implementación previa en **Serenity BDD + Screenplay** (`serenity-screenplay`) aplicando patrones nativos, limpios y escalables del ecosistema Cypress.

---

## Aspectos destacados

- **Cypress puro + TypeScript estricto (`strict: true`, `noImplicitAny: true`)**, sin dependencias heredadas de Java, Maven, Selenium o Cucumber.
- **Arquitectura en capas limpia:** `Specs` → `Flows` → `Pages / Components` → `Fixtures / Utils`.
- **Selectores robustos y sin XPath:** CSS/semánticos estables (`#input-email`, `input[name="firstname"]`, `cy.contains()`).
- **Sincronización real:** `cy.intercept()` sobre `POST /index.php?route=account/login` y `POST /index.php?route=account/register` + retryability nativa (cero `cy.wait()` fijos).
- **Seguridad:** credenciales leídas exclusivamente desde variables de entorno (`.env` / CLI) y contraseñas ocultas en logs (`{ log: false }`).
- **Reutilización de sesión:** custom command `cy.loginWithSession()` basado en `cy.session()`.
- **Filtrado por tags:** `@Login`, `@NuevoUsuario`, `@smoke` y `@regression` con `@cypress/grep`.
- **Reporte HTML autocontenido:** `cypress-mochawesome-reporter` con gráficos, duración, errores y screenshots incrustados ante fallos.

---

## Arquitectura

```mermaid
flowchart LR
    Specs["e2e/*.cy.ts\n(Escenarios y assertions)"] --> Flows["flows/auth.flow.ts\n(Flujos reutilizables)"]
    Flows --> Pages["pages/*.page.ts\n(Page Objects)"]
    Flows --> Components["components/*.component.ts\n(AccountMenu dropdown)"]
    Specs --> Fixtures["fixtures/registration.json\n(Datos externos)"]
    Flows --> Utils["utils/\n(Email aleatorio y Env)"]
    Support["support/\n(commands.ts, e2e.ts)"] --> Specs
```

```text
cypress-e2e/
├── cypress/
│   ├── e2e/                          # Specs E2E
│   │   ├── login.cy.ts               # @Login, @smoke, @regression
│   │   └── register.cy.ts            # @NuevoUsuario, @regression
│   ├── pages/                        # Page Objects por pantalla
│   │   ├── home.page.ts
│   │   ├── login.page.ts
│   │   ├── register.page.ts
│   │   ├── account.page.ts
│   │   └── registerSuccess.page.ts
│   ├── components/                   # Componentes UI compartidos
│   │   └── accountMenu.component.ts
│   ├── flows/                        # Flujos de negocio reutilizables
│   │   └── auth.flow.ts
│   ├── fixtures/                     # Datos de prueba externos no sensibles
│   │   └── registration.json
│   ├── utils/                        # Tipos TypeScript y generadores dinámicos
│   │   ├── testData.ts
│   │   └── types.ts
│   └── support/                      # Hooks, reporter, grep y custom commands
│       ├── commands.ts
│       ├── e2e.ts
│       └── plugins.d.ts
├── cypress.config.ts                 # Multi-ambiente (default, dev, qa, prod, ci)
├── tsconfig.json
├── package.json
├── .env.example
└── .gitignore
```

---

## Requisitos

- **Node.js** `>= 18` (probado en `v26.x`)
- **npm** `>= 9`
- Navegador Electron (incluido con Cypress) o Google Chrome

---

## Instalación y configuración

```bash
git clone https://github.com/aematosy/cypress-e2e.git
cd cypress-e2e
npm ci
cp .env.example .env
```

Completa tu archivo `.env` local (ignorado por Git):

| Variable | Descripción | Ejemplo |
| :--- | :--- | :--- |
| `CYPRESS_ENV_NAME` | Perfil (`default`, `dev`, `qa`, `prod`, `ci`) | `default` |
| `CYPRESS_BASE_URL` | Sobrescribe la URL base del perfil | `https://opencart.abstracta.us/index.php` |
| `CYPRESS_LOGIN_EMAIL` | Email de prueba para `@Login` | `usuario@ejemplo.com` |
| `CYPRESS_LOGIN_PASSWORD` | Contraseña del usuario de prueba | `********` |

---

## Ejecución de pruebas

```bash
# Modo interactivo
npm run cy:open

# Suite completa (headless)
npm test

# Por tags
npm run test:smoke         # @smoke (Login)
npm run test:regression    # @regression (Login + Registro)
npm run test:login         # @Login
npm run test:registro      # @NuevoUsuario

# Un spec específico
npx cypress run --spec cypress/e2e/register.cy.ts

# Por navegador
npm run test:chrome
npm run test:electron

# Perfil CI (timeouts extendidos + retries: 2)
npm run test:ci

# Otro ambiente configurado
CYPRESS_ENV_NAME=qa npm test

# Verificación de tipos TypeScript
npm run typecheck
```

---

## Reportes HTML y evidencias

Al finalizar cualquier ejecución, se genera un reporte HTML autocontenido en:

```text
reports/html/index.html
```

Para abrirlo en macOS:

```bash
npm run report:open
```

Incluye métricas, gráficos, tiempos de ejecución, errores detallados y **screenshots incrustados automáticamente** en caso de fallo (también guardados en `cypress/screenshots/`).

---

## Escenarios cubiertos

| Spec | Tags | Flujo validado |
| :--- | :--- | :--- |
| `login.cy.ts` | `@Login`, `@smoke`, `@regression` | Apertura de home → navegación a Login desde `My Account` → autenticación con intercepción HTTP (`POST`) → validación de pantalla `My Account` |
| `register.cy.ts` | `@NuevoUsuario`, `@regression` | Apertura de home → navegación a Register desde `My Account` → generación de email aleatorio → envío de formulario con intercepción HTTP (`POST`) → confirmación de registro exitoso |

---

## Mapeo Serenity BDD + Screenplay → Cypress

| Serenity + Screenplay | Cypress + TypeScript |
| :--- | :--- |
| `.feature` (`@Login`, `@NuevoUsuario`) | `cypress/e2e/login.cy.ts`, `register.cy.ts` |
| `OpenCartHomePage` + `SeleccionarOpcionDeMiCuenta` | `home.page.ts` + `accountMenu.component.ts` |
| `OpenCartLoginPage`, `RegistroUsuarioPage`, `AccountPage`, `RegistroExitosoPage` | `login.page.ts`, `register.page.ts`, `account.page.ts`, `registerSuccess.page.ts` |
| Tasks (`OpenWeb`, `IngresarCredenciales`, `ConfirmarLogin`, etc.) | `cypress/flows/auth.flow.ts` |
| Interactions (`EscribirEnCampo`, `HacerClickRobusto`, `EsperarElemento`) | Comandos nativos Cypress con retryability |
| Questions (`MiCuentaVisible`, `RegistroCorrecto`) | Assertions `.should('be.visible')` |
| `Usuario.java` | `interface UserRegistrationData` (`utils/types.ts`) |
| `Utils.generarEmailAleatorio()` | `generateRandomEmail()` (`utils/testData.ts`) |
| `Time.waiting()` (`Thread.sleep`) | Eliminado (reemplazado por `cy.intercept()`) |
| `serenity.conf` (`default`, `dev`, `qa`, `prod`, `ci`) | Perfiles en `cypress.config.ts` |
| `browserstack` / `grid` (Selenium Grid) | No aplica en Cypress puro |
