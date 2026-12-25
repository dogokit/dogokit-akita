# Performance

## Playbooks

- [VoidZero Performance Playbook](https://perf.voidzero.dev): tips to make JavaScript build, lint, format, and test tools faster, covering Vite, Vite+, Vitest, and Oxc

Each tip lists the tool, the effort it takes, and the expected impact

Within each section, tips go from small to large effort. At the same effort, the more important tip comes first

### CI

- Run affected tests on pull requests
- Narrow the search for test files
- Try running one test file at a time
- Replay unchanged CI tasks from cache
- Set up CI in one step and run checks together
- Split your test suite across runners
- Fix the slowest phase of your test run
- Stop loading code your tests don’t need
- Let vitest doctor tune your test suite
- Keep isolation where tests need it

### Migrate

- Replace Prettier with Oxfmt
- Replace ESLint with Oxlint
- Upgrade to Vite 8 and Rolldown
- Swap tsup and Rollup for vp pack
- Collapse your toolchain into Vite+
- Move to Vitest 5

### Modern tooling

- Type-check with tsrs instead of tsc
- Stop calling your plugin on every module
- Stop Vite from re-optimizing dependencies
- Warm up your most expensive files
- Replace Husky and lint-staged with vp staged
- Retire nvm, tsx and ts-node
- Lint with types and type-check in one pass
- Test browser behavior in a real browser

### Agent-ready

- Give your agent a fast feedback loop
- Turn an AGENTS.md instruction into a lint error
- Put guardrails on AI-written code

### Ship it

- Start a new project with everything set up
- Load fewer files per route
- Stop shipping duplicate dependencies
- Make your library tree-shakeable
- Keep unchanged dependencies cached
- Hand your agent a bundle report
- Deploy a Vite app with one command

### Experimental

- Try Bundled Dev Mode on your largest app
- Find what's slowing down your build
- Stop one edit from re-hashing every chunk
- Compile only what you use from barrel files
- Share the task cache across CI jobs
- Make your first page load faster
- Run the React Compiler at Rust speed
- Speed up Cloudflare Worker startup
- Cut your server's cold start
- Process CSS with Lightning CSS
- Generate source maps in Rust
