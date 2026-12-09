import { defineConfig } from "vitest/config";

// The engines are plain functions; they're tested in Node without the extension runtime.
export default defineConfig({
  test: {
    include: ["tests/**/*.test.ts"],
    environment: "node",
  },
});
