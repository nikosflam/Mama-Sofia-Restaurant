import { defineConfig } from "vitest/config";

export default defineConfig({
  // Reads the "@/*" paths from tsconfig.json (Vite 8 built-in), so the mapping
  // isn't written twice.
  resolve: { tsconfigPaths: true },
  test: { setupFiles: ["./vitest.setup.ts"] },
});
