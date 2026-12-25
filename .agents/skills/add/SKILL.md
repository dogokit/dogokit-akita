---
name: add
description: Add one or more entries to this repo, usually a new tech stack note in stacks/, sometimes a guide in docs/guides/ or a reference in docs/references/. Runs in a new worktree and ends in a PR. A gate decides whether the entry also goes into the main README. Use when the user types /add, or asks to add, document or list a tool, stack, guide or reference, including add-this-into-a-guide requests with pasted text or screenshots. Not for vendoring another repo's skill pack (use extract-the-meerkat).
---

# Add

Add an entry to this repo. Most entries are a new stack note. Read [`human-friendly`](../human-friendly/SKILL.md) before writing any note or PR text

## Rules

- The word "add" is the trigger. Start this skill before you write any file, even when the user does not type /add and gives no branch or PR request. The worktree, the branch and the PR are the default for every add
- Never write the entry in the main checkout first and move it later. Open the worktree (step 2) before the first edit. If you already edited on `main`, copy the changes into the new worktree and restore `main` to clean
- Work in a new worktree and branch from `main`. Never add on `main` or on another open branch
- One PR per request. Several entries in one request go in one PR, one commit per entry
- Never overwrite an existing entry. If the file exists, update it only when the user asks, else stop and say so
- Do not invent facts. When the user supplies the content (pasted text, screenshots, a link), that is the source: keep its wording close, credit the author and source in one line, and skip the web check. Otherwise check the official site or repo for the name, links, package name and version. Use WebSearch, or the `web-fetch` agent when no fetch tool is at hand. Say so when you cannot verify one
- Get the most facts with the fewest reads. Check `llms.txt` on the official site first (for example `https://example.com/llms.txt`). It lists each page under `##` section headings, with a link and a one-line summary. Pick the sections and links you need from it. Fetch those pages only. Do not fetch the site's HTML home page or read a whole page when a section heading gives you the answer. Fall back to the HTML only when there is no `llms.txt`, and say so in the report
- Keep each note short and plain. Match the shape of the notes next to it
- Never touch app code. The only code in this repo is `index.ts`
- Do not add a note to the README unless the user asked for it or the gate below passes
- Vendored skill packs and stacks from other repos go through [`extract-the-meerkat`](../extract-the-meerkat/SKILL.md), not this skill
- Never put AI or tool credit text ("Generated with", "Claude Code" links) in the PR title or body. The [`good-pr`](../good-pr/SKILL.md) rules apply, and this skill does not override them

## 1. Pick the kind of entry

| Kind      | Folder             | File                | Use for                                         |
| --------- | ------------------ | ------------------- | ----------------------------------------------- |
| Stack     | `stacks/`          | `<tool-slug>.md`    | One tool, library, service or app (the default) |
| Guide     | `docs/guides/`     | `<topic-slug>.md`   | A how-to that spans tools                       |
| Reference | `docs/references/` | `<topic-slug>.md`   | Credits and inspirations                        |

- File names are lowercase kebab-case, like `react-helmet.md`
- The user names the target (`guides/ui-animations`): use that kind and slug. Do not ask
- Unsure of the kind: ask once, with the options above
- Look for a near duplicate first: `ls stacks | grep -i <word>` and `grep -ril <word> README.md stacks docs`. A tool that fits an existing note (a new package of the same tool) goes into that note

## 2. Open the worktree

```sh
git fetch origin main
git worktree add -b docs/add-<slug> .agents/worktrees/add-<slug> origin/main
```

- Branch name: `docs/add-<slug>`. For several entries use a short group name, like `docs/add-oxc-tools`
- If the branch or the worktree folder already exists, stop and ask. Do not reuse it
- Move the session into the new worktree and run every later command there
- If the tool has its own worktree feature (Claude Code `EnterWorktree`, Orca), use it. Name the branch the same way
- Run `vp install` in the new worktree before step 5. A new worktree has no `node_modules`, so `vp run check` fails without it

## 3. Write the entry

### Stack note

Read two notes in `stacks/` first. Then write:

```md
# <Name>

<One or two sentences: what the tool is, the job it does in this stack, and why it is here>

Official links:

- [<Name>](<official site>): official site
- [<Name> Docs](<docs url>): official docs
- [<Name> GitHub](<repo url>): source code, <license>

Third-party integrations:

- [<Label>](<url>): <integration> made by <who>, not an official <Name> page
```

- Description: one or two sentences in plain words. Take the facts from the official site or README. Say what the tool does, not just its name or a slogan
- Official links: only pages the project itself publishes (its own site, docs, or repo). Label each one with what it is. Add `- Package: ...`, `- Latest version: ...` or a short "use X instead of Y" line only when it helps and you verified it
- Third-party integrations: keep this section when the stack works with another tool through an integration, guide or plugin that is not official, and a reader needs it. Name who made it and say it is not official. Never put a third-party link under "Official links", even if it looks official. Leave the section out when there is none
- The file name is the link target in the README, so keep `<tool-slug>.md` exactly the same in both places

### Guide or reference

- Read two notes in the same folder first and match their shape
- Link to it from the nearest place that lists its siblings: `## Guides` or `## References` in the README, if the gate passes (see below)

## 4. Run the gate

The gate decides if the entry is also listed in the main [README](../../../README.md). Most entries stay in `stacks/` only. That is fine

If the user asked for the README up front, add the line and skip the gate. If the user said it does not go in the README, leave it out and skip the gate

Otherwise, score the entry. It passes when **at least two** of these are true:

1. It is a default or a clear first choice for a job, or the first entry of a new category
2. A new reader of the README would miss it
3. It fits a section that already exists (`Default Stack`, `Development Tools`, `Optional: ...`, `Guides`, `References`), or a new line in one of them

Else it fails. A tool you only want to remember, compare or try is not README material. A guide or reference uses the same checks, with "a new reader would miss it" meaning a how-to or credit a newcomer needs

Then:

- Show the user the verdict in two lines: pass or fail, and the one reason. On a pass, ask for a yes before you touch the README. Skip the question when the user already said where it goes
- On a pass, add one line to the best README section, in the style of its neighbours (`Label: [Name](stacks/<slug>.md)`). Keep the numbering right. A new default may mean you must renumber the list
- Guides go under `## Guides`. References go under `## References`
- Do not edit the `Core Stack` list, the hero, `Goal`, `Benefits` or `Features` through this skill. Ask first

## 5. Check and commit

- `vp run check` (format, lint, Markdown lint). Fix what it reports. If it still fails, stop and report. Otherwise commit with [`good-commit`](../good-commit/SKILL.md): `docs(stacks): add <name> stack`. The README link goes in the same commit as the note, since they are one change
- Several entries: one commit each, so a reviewer can drop one

## 6. Open the PR

Use [`good-pr`](../good-pr/SKILL.md). It is already in the right worktree, so it skips the worktree step

- Title in plain words: `Add Knip stack note`, or `Add Knip stack note and list it in README`
- Body: use the three sections from `good-pr` (Description, Situation, Proposal). Put the gate verdict under Proposal (for example "Not in README: one of many options")
- No Approach diagram, since this is a docs change

## Report

Give the PR URL, the entries added, the gate verdict for each, and the worktree path. Add one line for anything that failed or was skipped
