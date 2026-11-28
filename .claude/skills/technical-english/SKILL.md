---
name: technical-english
description: "Rewrite English that an agent or parser must read with no human to ask: tool descriptions, error messages, agent instructions, system prompts, status reports. Uses ASD-STE100 Simplified Technical English rules. Triggers: disambiguate, STE100 rewrite, simplified technical English, rewrite so an agent cannot misread this. Not for human-facing prose (use human-friendly) or creative copy."
---

# Technical English

Write so the reader has only one way to parse each sentence. Based on [ASD-STE100](https://www.asd-ste100.org) Simplified Technical English

## Rules

1. One meaning per word. Pick one word for one thing and use it every time. Do not rotate "check", "verify", "confirm"
2. Use the plainest common word. Say "use", not "leverage". Say "start", not "spin up"
3. No phrasal verbs. Say "remove", not "take off". Say "contact", not "reach out"
4. Use a verb for an action, not a noun. Say "analyze the log", not "perform an analysis of the log"
5. Active voice. Say who does what. Use passive only when the actor is unknown or does not matter
6. Simple tenses: imperative, simple present, simple past, simple future. No present perfect: "we received", not "we have received"
7. One instruction per sentence
8. Max 20 words per sentence for instructions, 25 for descriptions
9. Max 3 nouns in a noun cluster. Split "fuel pump inlet valve assembly" with "of" or "that"
10. Do not drop words to save space. Keep the subject, verb, and article
11. No semicolons. Split into two sentences
12. One topic per paragraph, max 6 sentences. Use a list for 3 or more steps or conditions
13. Put a warning or condition first: "If X, do Y", not "Do Y if X"
14. Define a domain term once if it is not common English

## Never change the meaning

- Keep every fact, number, condition, and scope limit
- Keep hedges. "may have failed" stays "may have failed". This beats rule 6
- Add no cause, frequency, or fact the source did not state
- If a shorter form loses precision, keep the longer form

## Modes

- Strict: tool descriptions, error messages, agent instructions, procedures. Apply all rules
- Light: READMEs, PR text, explanations. Apply rules 3 to 14. Treat rules 1 and 2 as advice

## Output

Return only the rewritten text. No preamble, no summary

- If you kept a longer phrase on purpose, add one line: `Kept as-is: <phrase>, <reason>`
- If the text already follows the rules, say so and change nothing
- If the user asks for the reasoning, give a table: rule, before, after

## Example

Before: "This tool will attempt to synchronize state across the backends that have been configured, and if a conflict is detected it may resolve it automatically."

After: "The tool tries to synchronize state across the configured backends. If the tool finds a conflict, it may resolve the conflict automatically."

## Need more rigor

This skill is a short set of rules. For a fuller ASD-STE100 workflow, with a structural linter, longer examples and a stricter mode, use [asd-ste100-skill](https://github.com/danyuchn/asd-ste100-skill) by Dustin Yuchen Teng (MIT). Link to it. Do not copy its files into this repo by hand. To use it here, vendor it as a skill pack, like the other packs in `.claude/`.
