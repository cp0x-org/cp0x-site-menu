import {defineConfig} from "vitest/config";

// Two entries: the element (the stylesheet and the font are inlined into it, so a page needs no
// loader for either) and the menu as plain data.
export default defineConfig({
  build: {
    target: "es2022",
    minify: false,
    lib: {
      entry: {index: "src/index.ts", data: "src/menu.ts"},
      formats: ["es"],
    },
  },
  test: {environment: "jsdom"},
});
