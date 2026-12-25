# Agent Guide

This repo is mostly docs, with a few minimal code examples. Read the [README](README.md) first.

## Where things live

- `README.md`: overview and stack choices
- `stacks/`: one note per tool
- `apps/` and `packages/`: Vite+ monorepo workspaces with minimal examples, see [Vite+](stacks/vite-plus.md)
- `docs/guides/`: how-to guides
- `docs/references/`: credits and inspirations
- `graphify-out/`: local knowledge graph, git-ignored. Build it once per worktree, see [Graphify](stacks/graphify.md)
- `.agents/skills/`: agent skills, listed in its [README](.agents/skills/README.md)
- `.claude/`: symlink to `.agents/` for Claude Code, which reads `.claude/`. Edit files in `.agents/` only
- `.agents/<pack>/`: skill packs from other people (`mattpocock`, `addyosmani`, `egm`, `pstack`). All four are Git submodules, so run `git clone --recurse-submodules`. Notes for each pack live in `stacks/`

## Pick a workflow

No single workflow rules this repo. Our own skills in `.agents/skills/` come first. The vendored packs are a toolbox: take one skill from a pack when it fits, and mix packs freely

Match the effort to the stakes. Find the row that fits the size, goal, and risk. If they point to different rows, pick the riskier one

| Workflow                             | Size                      | Goal                     | Risk                | Our skills                                                 | Pack skills                                                                                                                                                         | Check                                      |
| ------------------------------------ | ------------------------- | ------------------------ | ------------------- | ---------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------ |
| Small tweak                          | One file, a few lines     | Clear                    | Low, easy to undo   | `good-commit`, `human-friendly`                            | None                                                                                                                                                                | `vp run check`                             |
| Small feature                        | A few files, one PR       | Mostly clear             | Low to medium       | `implement-the-ant`, `good-pr`                             | Osmani `interview-me`, Pocock `tdd`                                                                                                                                 | Tests fail first, then pass                |
| Bug                                  | Unknown until found       | Symptom known, cause not | Depends on the area | `investigate-the-cat`                                      | Pocock `diagnosing-bugs`, Osmani `debugging-and-error-recovery`                                                                                                     | A test shows the bug, then passes          |
| Big or fuzzy feature                 | Many files or several PRs | Fuzzy                    | Medium              | `plan-the-lion`, `tdd-the-barramundi`, `implement-the-ant` | Pocock `grill-with-docs`, `to-spec`, `to-tickets`, Osmani `planning-and-task-breakdown`, `incremental-implementation`, EGM `egm-brainstorm`, pstack `figure-it-out` | A check after each phase                   |
| Production, security, or cannot undo | Any                       | Clear                    | High, hard to undo  | `review-the-kangaroo`, `db-the-bee`                        | Osmani `security-and-hardening`, `shipping-and-launch`, `doubt-driven-development`, pstack `blast-radius`, `principle-prove-it-works`                               | A full review and a fresh-eyes doubt check |

Each pack's skill paths are in its stack note in `stacks/` and in the [skills README](.agents/skills/README.md)

Rules:

- Do not run a whole pack on every task. More skills is not a smarter agent
- Do not copy a pack's rules into this file. Link to the pack instead
- When an agent repeats a mistake, fix our own skill or this file, not the vendored copy

## Always branch and PR

Changes go on a branch, never on `main`. Each branch gets its own Git worktree in `.agents/worktrees/`, so several agents can work side by side without touching the main checkout.

When a new request comes in and the session is still on `main`:

1. Create the worktree and branch first, following step 1 of the [`good-pr` skill](.agents/skills/good-pr/SKILL.md)
2. Make the changes and commit them in that worktree
3. Open the PR with the [`good-pr` skill](.agents/skills/good-pr/SKILL.md). This request counts as the user asking for the PR

## Before you finish

- Run `vp run check` (format, lint, types, Markdown lint). Fix with `vp run check:fix`
- A Git pre-commit hook in `.vite-hooks/pre-commit` runs `vp run check` for every agent. `vp install` turns it on. Never skip it with `--no-verify`
- Keep changes small and in the right folder
- Do not add real app code. Code in `apps/` and `packages/` stays a minimal example, like `index.ts`. Tool config lives in `vite.config.ts`

## Working rules

- Write short, plain sentences. Use the `human-friendly` skill for user-facing text
- Commits follow Conventional Commits (`good-commit` skill)
- For branches and PRs, follow [CONTRIBUTING](.github/CONTRIBUTING.md) and the `good-pr` skill
- Agent sessions never switch branches in the main checkout. To start a branch or check out a PR, make a new worktree in `.agents/worktrees/` and move the session into it. See [Always branch and PR](#always-branch-and-pr) and step 1 of the [`good-pr` skill](.agents/skills/good-pr/SKILL.md)
