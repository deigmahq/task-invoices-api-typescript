import { existsSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { defineConfig } from "vitest/config";

const vendor = fileURLToPath(new URL("./vendor", import.meta.url));

export default defineConfig({
  plugins: [
    {
      // Packages kept in vendor/ resolve like installed ones, so the tests need nothing fetched.
      name: "vendor",
      enforce: "pre",
      resolveId(source) {
        const entry = `${vendor}/${source}/index.ts`;
        return /^[a-z][a-z0-9-]*$/.test(source) && existsSync(entry) ? entry : null;
      },
    },
  ],
});
