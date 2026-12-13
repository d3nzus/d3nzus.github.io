import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

const PUBLIC_RAW_PREFIX = "public-raw:";
// Keep the virtual id on a JS extension. Vite treats known asset extensions
// (txt, png, ...) as text/asset modules, which would export the generated
// module source code instead of the file contents.
const VIRTUAL_SUFFIX = ".raw.js";

/**
 * Import files from public/ as raw strings. Vite does not support importing
 * public assets from JavaScript, so expose them through a virtual module.
 */
function publicRaw() {
  const resolvedPrefix = "\0" + PUBLIC_RAW_PREFIX;
  return {
    name: "public-raw",
    enforce: "pre",
    resolveId(id) {
      if (!id.startsWith(PUBLIC_RAW_PREFIX)) return;
      const file = id.slice(PUBLIC_RAW_PREFIX.length);
      if (file.includes("..")) throw new Error(`public-raw: invalid path "${file}"`);
      return resolvedPrefix + file + VIRTUAL_SUFFIX;
    },
    load(id) {
      if (!id.startsWith(resolvedPrefix) || !id.endsWith(VIRTUAL_SUFFIX)) return;
      const file = id.slice(resolvedPrefix.length, -VIRTUAL_SUFFIX.length);
      const path = fileURLToPath(new URL(`./public/${file}`, import.meta.url));
      return `export default ${JSON.stringify(readFileSync(path, "utf8"))}`;
    },
  };
}

export default defineConfig({
  base: "",
  plugins: [
    publicRaw(),
    react(),
    tailwindcss(),
  ],
});
