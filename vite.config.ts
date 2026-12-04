import landmines from "@interfere/landmines/configs/recommended.json" with { type: "json" }
import { defineConfig, type UserConfig } from "vite-plus"

export default defineConfig({
  fmt: {
    semi: false,
    singleQuote: false,
    jsxSingleQuote: false,
    tabWidth: 2,
    useTabs: false,
    printWidth: 80,
    trailingComma: "all",
    arrowParens: "avoid",
    bracketSameLine: false,
    bracketSpacing: true,
    embeddedLanguageFormatting: "auto",
    endOfLine: "lf",
    htmlWhitespaceSensitivity: "css",
    proseWrap: "always",
    quoteProps: "as-needed",
    singleAttributePerLine: false,
    sortPackageJson: true,
    sortImports: {
      internalPattern: ["^~"],
      groups: [
        "builtin",
        "external",
        "internal",
        ["parent", "sibling", "index"],
        "style",
        "unknown",
      ],
      newlinesBetween: true,
    },
    sortTailwindcss: true,
    overrides: [
      {
        files: ["**/*.md", "**/*.json"],
        options: {
          useTabs: false,
        },
      },
      {
        files: ["**/*.md"],
        options: {
          proseWrap: "preserve",
        },
      },
    ],
    ignorePatterns: [".claude/**", ".agents/**"],
  },
  lint: {
    ignorePatterns: [".claude/**", ".agents/**"],
    options: {
      typeAware: true,
      typeCheck: true,
    },
    extends: [landmines as NonNullable<UserConfig["lint"]>],
    jsPlugins: [
      {
        name: "vite-plus",
        specifier: "vite-plus/oxlint-plugin",
      },
      "@shadcn/lint",
    ],
    rules: {
      "vite-plus/prefer-vite-plus-imports": "error",
    },
  },
})
