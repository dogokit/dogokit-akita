# Vitest

Testing framework. In this repo it comes inside [Vite+](vite-plus.md), so you do not install `vitest` on its own

Links:

- [Vitest](https://vitest.dev)
- [Vite+ test guide](https://viteplus.dev/guide/test)
- [Vite+ task cache](https://viteplus.dev/guide/cache)

## In this repo

- Import test APIs from `vite-plus/test`, not `vitest`
- Put test config in the `test` block of `vite.config.ts`. Do not add a `vitest.config.ts`
- `vite-plus` 1.8.0 ships Vitest 5.1.1. To update Vitest, update `vite-plus`
- Vitest 5 needs Node.js `^22.18.0 || ^24.11.0 || >=26.0.0`

## Run only affected tests

Two layers skip work. Use both

Skip whole packages: each package defines `test` as a task in its own `vite.config.ts`. Vite+ caches tasks, so `vp run -r test` only reruns a package when a file its tests read has changed

```ts
// packages/utils/vite.config.ts
export default defineConfig({
  run: {
    tasks: {
      test: "vp test",
    },
  },
})
```

- Do not also add a `test` script to that package's `package.json`. Scripts are not cached
- On a miss, Vite+ prints why, such as `○ cache miss: 'src/index.ts' modified`
- Check what would run without running it: `vp run --dry-run -r test`
- Clear the cache: `vp cache clean`

Skip test files inside a package: Vitest follows imports to find the tests that touch changed files

- `vp test --changed`: tests affected by uncommitted changes
- `vp test --changed origin/main`: tests affected since `origin/main`
- `vp test related src/index.ts --run`: tests that import the given files

Put `vp run` flags before the task name. `vp run -r test --dry-run` passes `--dry-run` to Vitest and fails
