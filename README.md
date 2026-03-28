# ts-future

Fast and modern TypeScript template — the oxidized sibling of [ts-boring](https://github.com/tizzyapunkt/ts-boring).

Uses the Rust-based VoidZero toolchain for maximum speed without sacrificing the simplicity of a plain Node.js project.

- **Node 22.x LTS** with native TypeScript execution (`noEmit: true`)
- **Vitest** for testing — Jest-compatible API, no ESM hacks
- **Oxlint** for linting — 50–100x faster than ESLint, 600+ rules built-in
- **Oxfmt** for formatting — Prettier-compatible, 36x faster
- **pnpm** for package management
- **Husky + lint-staged** for pre-commit quality checks

## Setup

```bash
pnpm install
pnpm prepare
```

## Scripts

```bash
pnpm start        # run the app
pnpm watch        # run with file watcher
pnpm test         # run tests once
pnpm test:watch   # run tests in watch mode
pnpm lint         # lint with oxlint
pnpm format       # format with oxfmt
```

## Stack

| Concern    | Tool     | Replaces         |
|------------|----------|------------------|
| Testing    | Vitest   | Jest + ts-jest   |
| Linting    | Oxlint   | ESLint + plugins |
| Formatting | Oxfmt    | Prettier         |
| Packages   | pnpm     | npm              |
