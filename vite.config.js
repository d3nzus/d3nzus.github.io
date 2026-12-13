import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

const PUBLIC_RAW_PREFIX = "public-raw:";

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
      return resolvedPrefix + file;
    },
    load(id) {
      if (!id.startsWith(resolvedPrefix)) return;
      const file = id.slice(resolvedPrefix.length);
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
