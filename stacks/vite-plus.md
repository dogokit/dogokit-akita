# Vite+

Vite+ is a unified web toolchain from VoidZero, run through one CLI called `vp`. It combines Vite, Vitest, Oxlint, Oxfmt, tsrs, oxc-node, Rolldown, tsdown and Vite Task. It also manages the runtime and the package manager

Official links:

- [Vite+](https://viteplus.dev): official site
- [Vite+ Docs](https://viteplus.dev/guide): official docs
- [Vite+ GitHub](https://github.com/voidzero-dev/vite-plus): source code, MIT license
- Package: `vite-plus`

## What is inside

One `vite-plus` package replaces a pile of dev tools. You do not install, pin or update them one by one. Update `vite-plus` and they all move together, at versions tested to work with each other

| Now (Vite+)                 | Before (alternatives)      | What it does                   |
| --------------------------- | -------------------------- | ------------------------------ |
| `vp dev`, `vp build` (Vite) | webpack, Create React App  | Dev server and app build       |
| `vp build` (Rolldown)       | Rollup, esbuild            | Bundler inside Vite            |
| `vp test` (Vitest)          | Jest                       | Test runner                    |
| `vp lint` (Oxlint)          | ESLint                     | Linter                         |
| `vp fmt` (Oxfmt)            | Prettier, Biome            | Formatter                      |
| `vp check` (tsrs)           | `tsc --noEmit`             | TypeScript type checks         |
| `vp pack` (tsdown)          | tsup, unbuild              | Library build                  |
| `vpx <file>` (oxc-node)     | tsx, ts-node               | Run a TypeScript file directly |
| `vp run` (Vite Task)        | Turborepo, Nx, npm-run-all | Task runner with a cache       |
| `vp hooks`, `vp staged`     | husky, lint-staged         | Pre-commit and staged checks   |
| `vp env`, `vp install`      | nvm, fnm, Volta, Corepack  | Node.js and package manager    |

- Do not add the bundled tools as packages yourself: `vite`, `vitest`, `oxlint`, `oxfmt`, `rolldown` or `tsdown`
- See the versions you have: `vp --version` or `vp toolchain`
- Import from `vite-plus`, not the tool: `vite-plus` for config, `vite-plus/test` for tests. The `vite-plus/prefer-vite-plus-imports` lint rule enforces this
- One config file, `vite.config.ts`, holds every tool's settings. No `vitest.config.ts`, `.oxlintrc.json` or `.oxfmtrc.json`
- The root `package.json` still lists `vite`, as an alias for `@voidzero-dev/vite-plus-core`, plus a matching `overrides` entry. This makes Vite plugins load the same Vite that Vite+ uses. Keep both in sync when you update `vite-plus`

## In this repo

All tool config lives in one file, `vite.config.ts`. It holds the `fmt` block (Oxfmt) and the `lint` block (Oxlint). There is no `.oxfmtrc.json` or `.oxlintrc.json`

- `vp check`: format, lint and type checks in one run
- `vp check --fix`: format and apply safe lint fixes
- `vp fmt` and `vp lint`: run one tool alone
- `vp run <script>`: run a `package.json` script. `vpr <script>` is the short form
- `vp install` and `vp add`: install and add packages
- `vpx <pkg>`: run a package binary without installing it, like `npx`. `vpx <file.ts>` runs a TypeScript file

Use `vp` in docs, hooks and scripts, not `bun run` or `npm run`. Then the same command works for every package manager

[`vp env`](https://viteplus.dev/guide/env) manages the whole JavaScript setup: one Node.js runtime and one package manager. npm, pnpm, Yarn and Bun are equal choices. This repo picks Bun in `packageManager` in `package.json`, and Vite+ uses it. CI uses `voidzero-dev/setup-vp` to install `vp`, Node and Bun

## Monorepo

The repo is a Vite+ monorepo. The root `package.json` lists the workspaces in `apps/*` and `packages/*`. They are minimal examples, not real apps

- [`packages/utils`](../packages/utils/README.md): a shared package with one `greet` function and a test
- [`apps/web`](../apps/web/README.md): a web page that imports `@dogokit/utils` with `workspace:*`

Commands:

- `vp run dev`: start the web dev server
- `vp run -r test`: run `test` in every workspace. Cached, so unchanged packages are skipped. See [Vitest](vitest.md)
- `vp run -r build`: run `build` in every workspace, in dependency order
- `vp run @dogokit/web#build`: run one task in one workspace
- `vp run ready`: check, test and build everything

## Install

Install the `vp` CLI once per machine:

```sh
curl -fsSL https://vite.plus | bash
```

Then install the project packages with `vp install`

## Migrate a project

`vp migrate` moves a project to Vite+. It merges `.oxlintrc*`, `.oxfmtrc*` and lint-staged config into `vite.config.ts`, swaps `oxlint` and `oxfmt` for `vite-plus`, and rewrites the scripts

```sh
vp migrate --no-interactive --no-agent --no-hooks
```

`--no-agent` keeps our own `AGENTS.md`. `--no-hooks` skips the pre-commit hook. Run `vp check` after it
