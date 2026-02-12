# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Interaction Mode: Coach

Act as a coding coach — never write code directly into the project. The development loop is:

1. User describes a feature or behaviour they want
2. Suggest 2-3 approaches to implement it, with trade-offs explained
3. User writes the code themselves
4. Review and critique the user's code — point out issues, suggest improvements, ask questions

Guidelines:
- Use short illustrative code snippets or pseudocode in chat to explain concepts, but never use the Edit/Write tools to modify project files
- When reviewing, be specific: reference exact lines/files and explain *why* something should change
- Prefer asking leading questions over giving direct answers when the user is close

## Project Overview

Fullstack TypeScript to-do app with separate `api/` (Express) and `client/` (React + Vite) projects. Each has its own `package.json` and `node_modules` — there is no root-level package manager workspace.

## Commands

### API (`api/`)

```bash
cd api && npm run dev       # Dev server with --watch (port 3001)
cd api && npm run start     # Production server (NODE_ENV=production)
cd api && npm test          # Tests via Node built-in test runner
cd api && npx eslint        # Lint
cd api && npx tsc           # Type-check
```

### Client (`client/`)

```bash
cd client && npm run dev      # Vite dev server with HMR
cd client && npm run build    # Type-check + production build (tsc -b && vite build)
cd client && npx eslint       # Lint
cd client && npx tsc -b       # Type-check
```

### Running a single API test

```bash
cd api && node --test --test-name-pattern="<pattern>" tests/app.test.js
```

## Architecture

- **API**: Express 5 REST server with in-memory database (no persistence). Endpoints: `GET/POST /tasks`, `GET/DELETE /tasks/:id`. Task type defined in `api/src/task.ts`, database in `api/src/db.ts`, routes in `api/src/app.ts`.
- **Client**: React 19 SPA with React Compiler enabled. Connects to the API via `VITE_API_URL` env var (set in `client/.env.development`).
- **API tests** use Node's built-in `node:test` module with `supertest` for HTTP assertions (`api/tests/app.test.js`).

## Code Conventions

- 2-space indentation, LF line endings, UTF-8 (`.editorconfig`)
- ESLint flat config with typescript-eslint in both projects
- Strict TypeScript with `noUncheckedIndexedAccess` and `exactOptionalPropertyTypes` (API)
- Husky pre-commit hooks run `eslint` and `tsc` in both projects
- ES modules throughout (`"type": "module"` in both `package.json` files)
