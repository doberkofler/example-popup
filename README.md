# example-popup

Browser popup example built with Vite, TypeScript, Vitest, and Playwright.

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![Node.js CI](https://github.com/doberkofler/example-popup/actions/workflows/node.js.yml/badge.svg)](https://github.com/doberkofler/example-popup/actions/workflows/node.js.yml)

## Prerequisites

- Node.js 26 or newer
- pnpm (latest stable)

## Development Workflow

This project is built using **Vite 8** for high-performance development and bundling.

1. **Install dependencies**:
   ```bash
   pnpm install
   ```
2. **Install Playwright browsers** (first time only):
   ```bash
   pnpm exec playwright install chromium
   ```
3. **Start the development server**:
   ```bash
   pnpm run dev
   ```

### Available Scripts

- `pnpm run dev`: Starts the development server.
- `pnpm run build`: Builds the project for production.
- `pnpm run preview`: Previews the production build.
- `pnpm run typecheck`: Type-checks the application, tests, and tooling configuration.
- `pnpm run lint`: Lints the codebase using **Oxlint** with type-aware rules.
- `pnpm run knip`: Checks for unused files, exports, and dependencies.
- `pnpm run format`: Formats authored files using **Oxfmt**.
- `pnpm run format:check`: Verifies formatting with **Oxfmt**.
- `pnpm run test`: Runs the unit test suite using **Vitest**.
- `pnpm run test:coverage`: Runs the unit test suite with coverage.
- `pnpm run test:e2e`: Runs end-to-end tests using **Playwright**.
- `pnpm run verify`: Full verification pipeline (typecheck, lint, knip, format check, build, coverage tests, and E2E tests).

### Verification

```bash
pnpm install --frozen-lockfile
pnpm run verify
```

## Tooling

- **TypeScript 7**: Strict type checking across the browser app, tests, and tooling configuration.
- **Vite 8**: Modern, ultra-fast development and build tool.
- **Vitest**: Vite-native testing framework with browser support.
- **Playwright**: Reliable E2E and browser automation.
- **Oxlint**: Extremely fast JavaScript/TypeScript linter with type-aware rules.
- **Oxfmt**: High performance JavaScript / TypeScript formatter.
- **Knip**: Unused file, export, and dependency analysis.
- **Husky & Commitlint**: Ensuring high-quality commit messages.
- **Conventional Changelog**: Automated changelog generation.
