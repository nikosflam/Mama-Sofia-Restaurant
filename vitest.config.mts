import { defineConfig } from "vitest/config";

// In Vitest an image import is a plain string, but next/image needs the object
// Next's build produces. This returns a small fake of it so the real
// next/image still runs, including placeholder="blur".
const imageImportStub = {
  name: "image-import-stub",
  enforce: "pre" as const,
  load(id: string) {
    if (!/\.(jpe?g|png|webp|avif|gif)$/i.test(id)) return null;
    const src = id.slice(id.indexOf("/public/") + "/public".length);
    return `export default ${JSON.stringify({
      src,
      width: 1536,
      height: 573,
      blurDataURL: "data:image/gif;base64,R0lGODlhAQABAAAAACw=",
    })};`;
  },
};

export default defineConfig({
  plugins: [imageImportStub],
  // Reads the "@/*" paths from tsconfig.json (Vite 8 built-in), so the mapping
  // isn't written twice.
  resolve: { tsconfigPaths: true },
  test: { setupFiles: ["./vitest.setup.ts"] },
});
