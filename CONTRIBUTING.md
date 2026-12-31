## Commit Message Guidelines

We follow the **Conventional Commits** specification. This is **enforced** by `commitlint` and is required for automated changelog generation.

**Format:** `type(scope): subject`

**Common Types:**
- `feat`: A new feature
- `fix`: A bug fix
- `docs`: Documentation only changes
- `style`: Changes that do not affect the meaning of the code (white-space, formatting, missing semi-colons, etc)
- `refactor`: A code change that neither fixes a bug nor adds a feature
- `perf`: A code change that improves performance
- `test`: Adding missing tests or correcting existing tests
- `chore`: Changes to the build process or auxiliary tools and libraries such as documentation generation

**Examples:**
- `feat(cli): add support for jsonc files`
- `fix(parser): handle empty input gracefully`
- `docs: update contributing guidelines`

## Verification

Requires Node.js 26 or newer and the latest stable pnpm.

```sh
pnpm install --frozen-lockfile
pnpm exec playwright install chromium
pnpm run verify
```

`pnpm run verify` runs typecheck, Oxlint, Knip, Oxfmt format checking, the production build, unit tests with coverage, and Playwright E2E tests.

## Release Process

To release a new version:

```sh
pnpm release -- patch   # or minor / major
```

This will automatically:
1. Run the CI suite (`pnpm run verify`).
2. Bump the version in `package.json`.
3. Update the `CHANGELOG.md`.
4. Commit, tag, and push the changes.
5. Create a GitHub release with auto-generated notes.
6. Publish to npm (if configured).

**Note:** NPM publishing is **disabled** by default for new projects. To enable it:
1. Set `"private": false` in `package.json`.
2. Set `"publish": true` in `.release-it.json`.
3. Ensure you have the necessary `NPM_TOKEN` configured.

## Dependencies

- **eslint-plugin-regexp**: ESLint plugin bridged into Oxlint for finding regexp mistakes and style guide violations.
- **release-it**: Interactive release tool for Git repositories.
- **@commitlint/cli**: Lint commit messages to ensure they follow conventional commits.
- **@commitlint/config-conventional**: Shareable commitlint config enforcing conventional commits.
- **@types/node**: TypeScript definitions for Node.js.
- **@vitest/browser**: Run Vitest in the browser.
- **@vitest/browser-playwright**: Playwright provider for Vitest browser mode.
- **@vitest/coverage-v8**: V8 coverage provider for Vitest.
- **conventional-changelog**: Generate a changelog from git metadata.
- **husky**: Modern native git hooks made easy.
- **knip**: Detect unused files, exports, and dependencies.
- **oxlint**: A JavaScript linter written in Rust.
- **oxlint-tsgolint**: TypeScript-specific rules for Oxlint.
- **oxfmt**: High performance JavaScript / TypeScript formatter.
- **typescript**: Strict TypeScript type checking and compiler support.
- **vitest**: A Vite-native unit test framework.
- **vite**: Native-ESM powered web dev build tool.
- **playwright**: Framework for browser automation.
- **@playwright/test**: End-to-end testing framework.
