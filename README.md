<!-- # Playwright Automation Framework (Demo)

This repository is a small, production-quality automation framework demo using Playwright (JavaScript).

Quick start

1. Install dependencies:

```bash
npm install
npx playwright install
```

# Playwright Automation Framework (Demo)

This repository is a compact automation framework demo using Playwright (JavaScript).

Quick start

1. Install dependencies and browsers:

```bash
npm install
npx playwright install
```

2. Run all tests (headed by default via config):

```bash
npm test
```

3. Run tests in headed mode explicitly (alternative):

```bash
npm run test:headed
```

4. Run UI tests only or API tests:

```bash
npm run test:ui
npm run test:api
```

5. See the HTML report after a run:

```bash
npx playwright show-report reports/html-report
```

Structure

- `src/pages` — Page Objects
- `src/tests` — Playwright tests (UI + API)
- `src/utils` — small utilities (logger)
- `data` — data-driven test inputs (JSON)
- `reports` — test reports (HTML)

CI

A GitHub Actions workflow is included at `.github/workflows/ci.yml` which installs Node, Playwright browsers, runs tests, and uploads the HTML report as an artifact.

Sensitive data

This demo does not include any secrets. For real projects, use environment variables or a secrets manager; do not store credentials in source control.
