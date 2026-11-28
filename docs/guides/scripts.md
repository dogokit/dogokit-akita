# Scripts

This guide explains each script in `package.json`. Run one with `vp run <name>`, such as `vp run check`

## Naming

The script names use a prefix to group them:

- No prefix: code quality, such as `check`, `format` and `lint`
- `check:`: a check or a fix for one kind of problem, such as `check:fix` and `check:links`
- `deps:`: dependency scripts, such as `deps:outdated` and `deps:upgrade`
- `infra:`: Docker Compose for the database. `infra:test:` is for the ephemeral test stack. `infra:server:` checks the server Compose file
- `gen:`: generates values, such as a secret

## Code quality

Vite+ runs format, lint and type checks with one command, `vp check`. Its config lives in `vite.config.ts`. See [Vite+](../../stacks/vite-plus.md).

| Script        | What it does                                              | When to use it                      |
| ------------- | --------------------------------------------------------- | ----------------------------------- |
| `check`       | Runs `vp check` (format, lint, types), then `lint:md`     | Before you finish, and in CI        |
| `check:fix`   | Formats the files and applies safe lint fixes             | To fix what `check` found           |
| `format`      | Formats the files with Oxfmt through Vite+ and saves them | To fix formatting only              |
| `lint`        | Lints with Oxlint through Vite+. Warnings fail too        | To see lint problems only           |
| `lint:md`     | Lints every Markdown file with markdownlint               | Inside `check`                      |
| `check:links` | Checks links in every Markdown file, except `.agents`     | By hand, since it needs the network |

`check` stops at the first failing step. To see every problem from one tool, run that tool alone, such as `vp run lint`

## Full check and setup

`ready` and `prepare` look alike, but they do different jobs:

| Script    | What it does                                             | When it runs                          |
| --------- | -------------------------------------------------------- | ------------------------------------- |
| `prepare` | Turns on the Git pre-commit hook with `vp hooks enable`  | By itself, after you install packages |
| `ready`   | Runs `check`, then `test` and `build` in every workspace | By hand, before you open a PR         |

`prepare` is a setup step. Your package manager runs it on its own after an install, so you do not need to run it. The hook it turns on runs `vp run check` before each commit.

`ready` is the full check. Use it when you want to know that the whole repo is ready, not only the lint and format.

## Local database

These scripts use `docker-compose.yml`. Use them for development. See the [Database](database.md) guide.

| Script        | What it does                                                  |
| ------------- | ------------------------------------------------------------- |
| `infra:up`    | Starts Postgres in the background and waits until it is ready |
| `infra:down`  | Stops Postgres and keeps the data                             |
| `infra:logs`  | Shows the Postgres logs. Press Ctrl+C to stop                 |
| `infra:reset` | Stops Postgres and deletes the data                           |

`infra:reset` deletes the data for good. Use it only when you want an empty database.

## Ephemeral test database

These scripts add `docker-compose.ephemeral.yml` to `docker-compose.yml`. The data lives in memory and is gone after `infra:test:down`. See the [Environments](environments.md) guide.

| Script            | What it does                                                    |
| ----------------- | --------------------------------------------------------------- |
| `infra:test:up`   | Starts a fresh Postgres and waits until it is ready             |
| `infra:test:port` | Prints the random host port of Postgres, for the `DATABASE_URL` |
| `infra:test:logs` | Shows the Postgres logs                                         |
| `infra:test:down` | Stops Postgres and deletes its data                             |

Always run `infra:test:down` at the end, even when the tests fail.

## Server

| Script                | What it does                                                                                     |
| --------------------- | ------------------------------------------------------------------------------------------------ |
| `infra:server:config` | Checks `docker-compose.server.yml` with `.env.example`. It prints nothing when the file is valid |

This script checks the file only. It does not start anything. Use real values on the server, not `.env.example`.

## Other

| Script       | What it does                                                 |
| ------------ | ------------------------------------------------------------ |
| `gen:secret` | Prints a random 32-byte string, such as for `SESSION_SECRET` |

## Dependencies

| Script          | What it does                                                     |
| --------------- | ---------------------------------------------------------------- |
| `deps:outdated` | Lists the dependencies that have a newer version                 |
| `deps:upgrade`  | Upgrades dependencies to new versions, including major ones      |
| `deps:ui`       | Runs the shadcn CLI, such as `vp run deps:ui add component-name` |

## App

| Script | What it does                                       |
| ------ | -------------------------------------------------- |
| `dev`  | Starts the dev server of the web app in `apps/web` |

## Placeholder tests

`test`, `test:unit` and `test:e2e` only print a message for now. They do not run any tests yet.

## Not defined yet

Some guides mention these scripts. This repo does not define them yet. Add them to your app's `package.json` when you need them:

- `build` and `start`, for the app itself
- `db:migrate`, `db:seed`, `db:generate` and other `db:*` scripts, for Prisma
