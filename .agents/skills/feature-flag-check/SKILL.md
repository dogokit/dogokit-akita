---
name: feature-flag-check
description: Shared rules for checking code, reports and plans with each feature flag both on and off. Other workflow skills (plan, design, implement, investigate, review, address) keep a short Feature flags hook that links here. Use when a skill with that hook runs and the work touches a feature flag, or when the user asks to check flag states, rollout or rollback.
---

# Feature flag check

A feature flag turns a feature on or off without a new deploy. Each flag splits the code into two paths, and both of them ship. A check that only runs one path is half a check. This file is the one source for how to check both. Each skill that opts in keeps only a short hook that links here

## The hook

Add this to a skill that opts in, before its Self-learning section when it has one:

```markdown
## Feature flags

When the work touches code behind a feature flag, check it with the flag on and off. Follow [`feature-flag-check`](../feature-flag-check/SKILL.md)
```

## 1. Find the flags

- Search the code path for flag calls. Look for the repo's flag tool first (for example [Unleash](../../../stacks/unleash.md), [Flagsmith](../../../stacks/flagsmith.md), LaunchDarkly, Laravel Pennant), then for env vars and config keys such as `FEATURE_*`, `ENABLE_*` or `*_enabled`
- Follow callers too. A flag checked in a parent component, route or job still gates the code below it
- For each flag, note: its name, its default when the flag service is down or the key is missing, where it is set (env, config, per tenant, per user, percentage) and its value in each environment you can read
- No flag on the path: say "No feature flags on this path" in one line and stop here

## 2. Check both states

For each flag, walk the path twice: once on, once off. A multi-value flag (variants, percentages) gets one walk per value that changes behaviour

| Check           | Question                                                                          |
| --------------- | --------------------------------------------------------------------------------- |
| Off path        | Does the old behaviour stay exactly the same when the flag is off?               |
| On path         | Does the new behaviour work end to end when the flag is on?                       |
| Default         | What happens when the flag service is down or the key is missing? Is that safe?   |
| Flip            | Does data written while on still read correctly after a switch back to off?       |
| Mixed           | Can two users, tenants or servers see different states at once without breaking? |
| Other flags     | Does this flag interact with another flag on the same path?                       |
| Clean-up        | Is there an issue or date to remove the flag and its dead path later?             |

## 3. Use it in each workflow

| Workflow                                                                                 | What to do                                                                                                          |
| ---------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------- |
| Plan ([`plan-the-lion`](../plan-the-lion/SKILL.md))                                      | Write acceptance criteria for the flag on and off. Name the flag and its default in Notes                           |
| Design ([`tdd-the-barramundi`](../tdd-the-barramundi/SKILL.md))                          | Name each flag, its default, its rollout steps and its rollback in Deployment and rollback                          |
| Implement ([`implement-the-ant`](../implement-the-ant/SKILL.md))                         | New flags default to off. Add tests for both states. Leave the off path unchanged                                   |
| Investigate ([`investigate-the-cat`](../investigate-the-cat/SKILL.md))                   | Read the flag state for the reporter's tenant, user and environment at the time of the report, before blaming code |
| Review ([`review-the-kangaroo`](../review-the-kangaroo/SKILL.md))                        | Check the diff and its tests cover both states. A broken off path is a blocker                                      |
| Address ([`address-the-elephant`](../address-the-elephant/SKILL.md))                     | Keep both paths working in each fix. Rerun the tests for both states                                                |

## 4. Report

Add one short table to the plan, review, verdict or handoff:

| Flag        | Off        | On         | How checked              |
| ----------- | ---------- | ---------- | ------------------------ |
| `<flag-key>` | <result>   | <result>   | <test name, code read, or not checked> |

Write "not checked" when you did not check a state. Never claim a state works unless a test, a read of the code or real data shows it

## Limits

- Read flag states only. Never turn a flag on or off in a shared or production environment unless the user clearly asks in this session
- Never invent a flag name, default or value. Anything you cannot read becomes "<Owner> to confirm"
- Never write real tenant names, user IDs or keys from a flag service into a skill, issue or PR. Use placeholders
