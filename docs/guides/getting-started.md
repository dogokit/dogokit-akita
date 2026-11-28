# Getting Started

This guide takes you from a fresh clone to a running app. It also explains each script in `package.json`

## Prerequisites

### Vite+

Use [Vite+](https://viteplus.dev) and its `vp` CLI to run every command in this repo. See the [Vite+](../../stacks/vite-plus.md) stack note

Install `vp` once per machine:

```sh
curl -fsSL https://vite.plus | bash
```

`vp` works with any package manager. npm, pnpm, Yarn and Bun are all equal choices. This repo picks Bun in `packageManager` in `package.json`, and `vp` uses it for you. You do not need to install Bun first

[`vp env`](https://viteplus.dev/guide/env) manages the whole JavaScript setup: one Node.js runtime and one package manager. To see what it picked, run:

```sh
vp env current
```

Common commands:

- `vp install`: install the packages
- `vp add <package>`: add a package. Use `vp add -D <package>` for a dev dependency
- `vp run <script>`: run a `package.json` script, such as `vp run check`. `vpr <script>` is the short form
- `vpx <package>`: run a package without installing it

### Docker

Use [Docker](https://docker.com) to run containers, mainly the database. Install one of these:

- [OrbStack](https://orbstack.dev) on macOS
- [Docker Desktop](https://docker.com/products/docker-desktop) or [Podman](https://podman.io) anywhere else

## Set up

### Clone the repo

```sh
vpx degit dogokit/dogokit-akita <your-project-name>
```

Or with Git:

```sh
git clone --depth 1 https://github.com/dogokit/dogokit-akita.git <your-project-name>
```

### Install the packages

```sh
vp install
```

This also runs the `prepare` script, which turns on the Git pre-commit hook. See [Full check and setup](#full-check-and-setup)

### Check the code

```sh
vp run check
```

If it finds problems, fix the safe ones with:

```sh
vp run check:fix
```

### Set the environment variables

Copy the example file once, then change the `change_*` values if you want your own. Git ignores `.env`

```sh
cp .env.example .env
```

For `SESSION_SECRET`, make a random value with `vp run gen:secret`. For OAuth keys, see the [OAuth](oauth.md) guide. For staging and production files, see the [Environments](environments.md) guide

### Start the database

The database is PostgreSQL. To run it locally in Docker:

```sh
vp run infra:up
```

You can also use a hosted database, such as [Prisma Postgres](../../stacks/prisma-postgres.md), [Supabase](../../stacks/supabase.md) or [Neon](../../stacks/neon.md). See the [Database](database.md) guide

### Run the app

```sh
vp run dev
```

To build the web app and try the build:

```sh
vp run @dogokit/web#build
vp run @dogokit/web#preview
```

## Project structure

The repo is a monorepo. It looks mostly like this:

```sh
├── apps/
│   ├── web/
│   └── api/
├── packages/
│   └── utils/
├── docs/
├── stacks/
├── docker-compose.yml
└── README.md
```

Add or remove workspaces in `apps/` and `packages/` as you need, such as `apps/admin` or `packages/ui`

## Scripts

Run a script with `vp run <name>`, such as `vp run check`

The script names use a prefix to group them:

- No prefix: code quality, such as `check`, `format` and `lint`
- `check:`: a check or a fix for one kind of problem, such as `check:fix` and `check:links`
- `deps:`: dependency scripts, such as `deps:outdated` and `deps:upgrade`
- `infra:`: Docker Compose for the database. `infra:test:` is for the ephemeral test stack. `infra:server:` checks the server Compose file
- `gen:`: generates values, such as a secret

### Code quality

Vite+ runs format, lint and type checks with one command, `vp check`. Its config lives in `vite.config.ts`

| Script        | What it does                                              | When to use it                      |
| ------------- | --------------------------------------------------------- | ----------------------------------- |
| `check`       | Runs `vp check` (format, lint, types), then `lint:md`     | Before you finish, and in CI        |
| `check:fix`   | Formats the files and applies safe lint fixes             | To fix what `check` found           |
| `format`      | Formats the files with Oxfmt through Vite+ and saves them | To fix formatting only              |
| `lint`        | Lints with Oxlint through Vite+. Warnings fail too        | To see lint problems only           |
| `lint:md`     | Lints every Markdown file with markdownlint               | Inside `check`                      |
| `check:links` | Checks links in every Markdown file, except `.agents`     | By hand, since it needs the network |

`check` stops at the first failing step. To see every problem from one tool, run that tool alone, such as `vp run lint`

### Full check and setup

`ready` and `prepare` look alike, but they do different jobs:

| Script    | What it does                                             | When it runs                          |
| --------- | -------------------------------------------------------- | ------------------------------------- |
| `prepare` | Turns on the Git pre-commit hook with `vp hooks enable`  | By itself, after you install packages |
| `ready`   | Runs `check`, then `test` and `build` in every workspace | By hand, before you open a PR         |

`prepare` is a setup step. Your package manager runs it on its own after an install, so you do not need to run it. The hook it turns on runs `vp run check` before each commit

`ready` is the full check. Use it when you want to know that the whole repo is ready, not only the lint and format

### Local database

These scripts use `docker-compose.yml`. Use them for development. See the [Database](database.md) guide

| Script        | What it does                                                  |
| ------------- | ------------------------------------------------------------- |
| `infra:up`    | Starts Postgres in the background and waits until it is ready |
| `infra:down`  | Stops Postgres and keeps the data                             |
| `infra:logs`  | Shows the Postgres logs. Press Ctrl+C to stop                 |
| `infra:reset` | Stops Postgres and deletes the data                           |

`infra:reset` deletes the data for good. Use it only when you want an empty database

### Ephemeral test database

These scripts add `docker-compose.ephemeral.yml` to `docker-compose.yml`. The data lives in memory and is gone after `infra:test:down`. See the [Environments](environments.md) guide

| Script            | What it does                                                    |
| ----------------- | --------------------------------------------------------------- |
| `infra:test:up`   | Starts a fresh Postgres and waits until it is ready             |
| `infra:test:port` | Prints the random host port of Postgres, for the `DATABASE_URL` |
| `infra:test:logs` | Shows the Postgres logs                                         |
| `infra:test:down` | Stops Postgres and deletes its data                             |

Always run `infra:test:down` at the end, even when the tests fail

### Server

| Script                | What it does                                                                                     |
| --------------------- | ------------------------------------------------------------------------------------------------ |
| `infra:server:config` | Checks `docker-compose.server.yml` with `.env.example`. It prints nothing when the file is valid |

This script checks the file only. It does not start anything. Use real values on the server, not `.env.example`

### Dependencies

| Script          | What it does                                                     |
| --------------- | ---------------------------------------------------------------- |
| `deps:outdated` | Lists the dependencies that have a newer version                 |
| `deps:upgrade`  | Upgrades dependencies to new versions, including major ones      |
| `deps:ui`       | Runs the shadcn CLI, such as `vp run deps:ui add component-name` |

Major versions can break things. After `deps:upgrade`, run `vp run ready`

### Other

| Script       | What it does                                                 |
| ------------ | ------------------------------------------------------------ |
| `dev`        | Starts the dev server of the web app in `apps/web`           |
| `gen:secret` | Prints a random 32-byte string, such as for `SESSION_SECRET` |

`test`, `test:unit` and `test:e2e` only print a message for now. They do not run any tests yet

### Not defined yet

This repo does not define these scripts yet. Add them to your app's `package.json` when you need them:

- `build` and `start`, for the app itself
- `db:migrate`, `db:seed`, `db:generate`, `db:studio` and other `db:*` scripts, for [Prisma](../../stacks/prisma.md)

Prisma Migrate writes migration files into the repo. Commit them with the schema change, so every environment runs the same steps

## Make it yours

- Find and replace "Dogokit" and "Dogokit Akita" with your own name
- Arrange and remove components as you need
- Pick a host to deploy to. See [Deployment](../../README.md#deployment-paas-and-services) in the README
- Set up the services you need, such as [Uploadcare](../../stacks/uploadcare.md) for uploads, [Resend](../../stacks/resend.md) for email and [PostHog](https://posthog.com) for analytics
