# Agent Guidelines: example-popup

This document provides essential instructions for autonomous agents (like Cursor, GitHub Copilot, or CLI agents) working on the `example-popup` repository.

## Build/Lint/Test

- `pnpm run verify`: Runs typecheck, lint, knip, format check, build, coverage tests, and E2E tests.
- `pnpm run dev`: Starts the development server.
- `pnpm run build`: Builds the project for production.
- `pnpm run typecheck`: Type-checks the application, tests, and tooling configuration.
- `pnpm run lint`: Lints the codebase with Oxlint (type-aware).
- `pnpm run knip`: Checks for unused files, exports, and dependencies.
- `pnpm run format`: Formats code with Oxfmt.
- `pnpm run format:check`: Verifies formatting with Oxfmt.
- `pnpm run test`: Runs unit tests.
- `pnpm run test:coverage`: Runs unit tests with coverage.
- `pnpm run test:e2e`: Runs E2E tests with Playwright.
- `pnpm exec vitest <file>`: Runs a specific test file.

## Project Overview

A small browser popup example built with Vite, TypeScript, Vitest, and Playwright, emphasizing type safety, performance, and best practices.

## Code Style & Conventions

### Language & Runtime

- **TypeScript:** Strict mode is mandatory. Use explicit types for public function boundaries.
- **Node.js:** Requires Node.js 26 or newer (`engines.node` is `>=26`).
- **ESM:** The project uses ES Modules (`"type": "module"` in `package.json`).
- **Bundler profile:** Vite owns the browser build; TypeScript uses `module: Preserve` and `moduleResolution: Bundler`.

### Imports

- **Built-ins:** Use the `node:` prefix for built-in modules (e.g., `import path from 'node:path';`).
- **Relative source imports:** Follow Vite resolution; existing source imports use explicit `.ts` extensions.
- **Types:** Use inline type specifiers in a single import declaration, e.g. `import {type KnipConfig} from 'knip';`.

### Formatting

- **Tooling:** Oxfmt is the sole formatter and is enforced via `pnpm run format:check`.
- **Settings:** Tabs, single quotes, semicolons, no bracket spacing, print width 160.

### Architecture & Types

- **Modularity:** Keep logic modularized.
- **Type Safety:** Validate external or untrusted data at runtime before domain use; never use explicit or unsafe `any`.
- **Immutability:** Prefer `readonly` and `const` where possible to ensure data integrity.
- **Linting:** Oxlint runs with type-aware linting and strict correctness, nursery, pedantic, perf, restriction, style, and suspicious categories. Fix code instead of disabling rules.

### Naming Conventions

- **Variables/Functions:** `camelCase`.
- **Constants:** `UPPER_SNAKE_CASE` for global constants.
- **Files:** Follow existing conventions (`src/Popup.ts`, `*.config.ts`); tests mirror production filenames with `.test.ts` or `.e2e-test.ts` suffixes.

### Error Handling

- **Errors:** Throw descriptive `Error` objects rather than literals.
- **Safety:** Always use `try...finally` or `using` (if applicable) to ensure resources like file handles or connections are closed.

## Mandatory Completion Protocol (Definition of Done)

No task involving code changes is considered complete until the agent provides the following "Evidence of Done" in its final response:

1. **Verification:** The agent MUST run `pnpm run verify` and include the full terminal output showing typecheck, Oxlint, Knip, Oxfmt, build, unit coverage tests, and Playwright E2E tests all pass.
2. **Test Coverage:** The agent MUST ensure that all new code is covered by tests and all existing tests pass.

**Failure to provide these logs means the task is INCOMPLETE.** The user is encouraged to reject any response that lacks this section.

## Git Workflow

- **Conventional Commits:** Adhere to the specification (e.g., `feat:`, `fix:`, `chore:`, `test:`).
- **Hooks:** Husky runs `pnpm run verify` on pre-commit. Do not bypass hooks.
- **Branches:** Use descriptive branch names like `feat/feature-name` or `fix/issue-description`.
