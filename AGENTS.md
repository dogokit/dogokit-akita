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
- `.agents/settings.json`: Claude Code settings, not a shared agent format. Its hooks use `$CLAUDE_PROJECT_DIR`, an env var that Claude Code sets, so the `CLAUDE_` name is expected. Other agents ignore this file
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

## Worktrees by default

This repo is built for AI agents first. Each branch gets its own Git worktree in `.agents/worktrees/`, so several agents can work side by side without touching the main checkout. Many of our skills, like `good-pr` and `add`, create a worktree for you

This is a default, not a rule. If you work alone, or your tool has a better way, a plain branch in one checkout is fine

## Before you finish

- Run `vp run check` (format, lint, types, Markdown lint). Fix with `vp run fix`
- Keep changes small and in the right folder
- Do not add real app code. Code in `apps/` and `packages/` stays a minimal example, like `index.ts`. Tool config lives in `vite.config.ts`

## Working rules

- Write short, plain sentences. Use the `human-friendly` skill for user-facing text
- Commits follow Conventional Commits (`good-commit` skill)
- For branches and PRs, follow [CONTRIBUTING](.github/CONTRIBUTING.md) and the `good-pr` skill
- Agent sessions never switch branches in the main checkout. To start a branch or check out a PR, make a new worktree in `.agents/worktrees/` and move the session into it. See [Worktrees by default](#worktrees-by-default) and step 1 of the [`good-pr` skill](.agents/skills/good-pr/SKILL.md)
