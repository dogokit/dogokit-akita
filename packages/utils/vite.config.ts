import { defineConfig } from "vite-plus"

export default defineConfig({
  run: {
    tasks: {
      test: "vp test",
    },
  },
})
