# Landmines

Landmines is a set of Oxlint rules that keep AI-written code honest. It stops tricks that pass CI but hide problems, like mocking the thing under test, fixed sleeps, test retries and prose comments. Each rule tells the agent what to do instead. It works as an Oxlint JS plugin, so it runs inside `vp lint` in [Vite+](vite-plus.md)

Official links:

- [Landmines GitHub](https://github.com/interfere-inc/landmines): source code and rule list, MIT
- [Landmines on npm](https://www.npmjs.com/package/@interfere/landmines): package
- Package: `@interfere/landmines`
- Needs Oxlint 1.81 or later and Node 22.18 or later

## In this repo

Installed as a dev dependency:

```sh
vp add -D @interfere/landmines
```

`vite.config.ts` extends the `recommended` config (`correctness` and `suspicious` rules) in the `lint` block. Vite+ does not take a path in `extends`, so the config is imported as JSON

```ts
import landmines from "@interfere/landmines/configs/recommended.json" with { type: "json" }
import { defineConfig, type UserConfig } from "vite-plus"

export default defineConfig({
  lint: {
    extends: [landmines as NonNullable<UserConfig["lint"]>],
  },
})
```

The cast is needed because the JSON file types each rule level as `string`

Other configs: `pedantic`, `style`, `restriction` and `all`. Extend more than one to layer them. Or skip `extends` and turn on single rules, like `"landmines/no-test-doubles": "error"`, after adding the plugin to `jsPlugins`
