# DESIGN — Playwright Automation Framework (short)

Architecture

- Test Runner: `@playwright/test` orchestrates UI and API tests.
- Page Objects: `src/pages/*` encapsulate UI locators and actions.
- Tests: `src/tests/ui` and `src/tests/api` contain spec files.
- Data: `data/*.json` for data-driven tests.
- Utils: `src/utils` for shared helpers (logging, reporting hooks).
- Reporting: Playwright HTML reporter (reports/html-report).

Folder structure

- src/pages — Page Object classes
- src/tests — Playwright tests (UI + API)
- src/utils — helpers and logger
- data — JSON/CSV test data
- reports — generated HTML reports

Tech choices & rationale

- Playwright: modern, fast, built-in test runner and API testing support.
- JavaScript/Node: fast setup, portability, and Playwright first-class support.
- Playwright HTML report: simple to generate and view in CI.
- Data-driven: JSON for readability and easy parameterization.

Scalability & flakiness

- Retry policy: `retries: 1` in config to reduce transient flakiness.
- Test isolation: Playwright creates a fresh browser context per test.
- Parallelism: Playwright runs tests in parallel by file, allowing horizontal scaling.
- Flaky detection: use retries, network stubbing, and stable locators; add a flakiness dashboard in next steps.

Sensitive data handling

- Use environment variables or a secrets manager (example: GitHub Actions secrets).
- Never commit credentials; inject at runtime via CI secrets or `.env` loaded at runtime.

Diagram (text)

Tests -> Playwright Test Runner -> (UI: Browser Contexts -> Page Objects) + (API: request contexts)

