# LearningPlaywright

A small Playwright test project for practicing browser automation with TypeScript.

## Requirements

- Node.js (LTS recommended)
- npm

## Setup

Install the project dependencies and the Chromium browser used by the tests:

```powershell
npm install
npx.cmd playwright install chromium
```

## Run the tests

Run all tests:

```powershell
npx.cmd playwright test
```

Run a specific test file:

```powershell
npx.cmd playwright test .\tests\04_tta-verify.spec.ts
```

Run tests with a visible browser:

```powershell
npx.cmd playwright test --headed
```

The current tests are in `tests/`. The project is configured to run them in Chromium; the GitHub Actions workflow runs the full suite on pushes and pull requests to `main` and `master`.
