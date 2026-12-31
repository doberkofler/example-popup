# 🚀 Project Setup Guide: example-popup

Welcome to your newly generated **web-vanilla** project! This document outlines what was scaffolded, the automated steps already completed, and the remaining manual adjustments required to finalize your setup.

**Status:** 🟢 **Successfully Completed**

## 📦 What Was Generated
* **Project Name:** `example-popup`
* **Template Used:** `web-vanilla`
* **Package Manager:** `pnpm`

---

## 📋 Initialization Checklist
The following tasks were executed during the generation process:
- [x] Scaffold project files and directories
- [x] Configure `package.json` with appropriate dependencies
- [x] Install dependencies using `pnpm`
- [x] Initialize Git repository (main branch)
- [ ] Create and push GitHub repository *(Skipped)*
- [x] Run initial CI pipeline (lint, build, test)

## ⏭️ Complete Skipped Steps Manually
Some initialization steps were marked as *(Skipped)*. Use the guidance below to complete them yourself:
- [ ] **Create and push GitHub repository manually:** Verify GitHub CLI auth with `gh auth status`, then run `gh repo create example-popup --public --source=. --remote=origin --push`.

---

## 🛠️ Manual Adjustments Needed
To complete your project setup, please review and manually update the following:
- [ ] **`LICENSE`**: Verify the copyright year and author name.
- [ ] **`package.json`**: Review the description, keywords, author, and repository links.
- [ ] **`README.md`**: Update with project-specific instructions, architecture details, and contribution guidelines.
- [ ] **`.gitignore`**: Note that there is a **`# Custom`** section at the end of the file for your own ignores.

---

## 💡 Next Steps
1. Review the generated codebase to familiarize yourself with the structure.
2. Start the development server using `pnpm run dev`.
3. Make your first commit and push to your remote repository.

---

## 💻 Available Commands
You can run these commands from the project root using `pnpm run <command>`:

| Command | Description |
| :--- | :--- |
| `dev` | Starts the development server |
| `build` | Builds the project for production |
| `typecheck` | Type-checks source, tests, and tooling configuration |
| `test` | Runs the unit test suite (Vitest) |
| `test:coverage` | Runs the unit test suite with coverage |
| `test:e2e` | Runs end-to-end tests (Playwright) |
| `lint` | Lints the codebase with Oxlint |
| `knip` | Checks for unused files, exports, and dependencies |
| `format` / `format:check` | Formats or verifies formatting with Oxfmt |
| `verify` | Runs typecheck, lint, knip, format check, build, coverage tests, and E2E tests |

---

## 🏗️ Web Vanilla Architecture
A standalone, blazing fast web application scaffolded with Vite.

### Source Files Generated
- **`index.html`**: The main HTML entry point that loads your application scripts.
- **`src/index.ts`**: The application entry point.
- **`src/Popup.ts`**: The popup component.

### How to Enhance
- Add new UI logic or Web Components inside the `src/` directory.
- Create styling (`.css` or `.scss`) and import it directly into `src/index.ts`.

---

## 🧪 Testing Strategy

### Unit Testing (Vitest)
This project is pre-configured with **Vitest** for blazing-fast unit testing and coverage reporting.
- **Where to put tests**: Create files with the `.test.ts` extension next to your source files (e.g., `src/index.test.ts`).
- **How to run**: `pnpm run test`
- **Watch mode**: `pnpm exec vitest` to automatically re-run tests on file changes.
- **Coverage**: Run `pnpm run test:coverage` to generate coverage reports. Aim for high coverage on core logic!

### End-to-End (E2E) Testing
This project is configured with **Playwright** for browser tests.
- **Where to put tests**: Add files matching `tests/e2e/**/*.e2e-test.ts`.
- **Install browsers**: `pnpm exec playwright install chromium`
- **How to run**: `pnpm run test:e2e`

---

## 🐙 Key Git Commands
Here are the most common Git operations you will use to manage your codebase:

| Command | Description |
| :--- | :--- |
| `git status` | Check the current state of your working directory |
| `git add .` | Stage all your changes for the next commit |
| `git commit -m "feat: your feature"` | Create a new commit (following Conventional Commits) |
| `git push` | Push your committed changes to the remote repository |
| `git pull` | Fetch and merge changes from the remote repository |
| `git checkout -b <branch>` | Create and switch to a new branch |

---

## 🐈 Key GitHub (`gh`) Commands
The `gh` CLI provides powerful tools to interact with GitHub right from your terminal:

| Command | Description |
| :--- | :--- |
| `gh repo view --web` | Open the repository in your default web browser |
| `gh repo create <name> --public --source=. --remote=origin --push` | Create and push a new GitHub repository |
| `gh pr create` | Create a new Pull Request |
| `gh pr checkout <pr-number>` | Checkout a Pull Request branch locally |
| `gh issue create` | Create a new Issue |
| `gh issue list` | List all open Issues |
| `gh repo delete <owner>/<repo> --yes` | Dangerously delete a repository completely (use with caution!) |

---

## 🚀 Creating a Release
This project uses Conventional Commits and automated changelogs. To create a new release:
1. **Run the release command:** `pnpm release`

This single command will automatically run your CI suite, bump the version, generate a changelog, create a Git tag, push to GitHub, and create a GitHub release.

**Note:** NPM publishing is disabled by default. See `CONTRIBUTING.md` for details on how to enable it.

---

<br>
<p align="center"><i>This file was auto-generated by <b>create-template-project</b>.</i></p>