import { spawnSync } from "node:child_process";
import { defineConfig } from "astro/config";
import offlineCache from "./scripts/build-offline.mjs";

// A publish build can supply the timestamp of the commit that will contain it.
const commitTime =
  process.env.COMMIT_TIME ??
  spawnSync("git", ["log", "-1", "--format=%cI"], {
    encoding: "utf8",
  }).stdout?.trim();

export default defineConfig({
  output: "static",
  base: process.env.BASE_PATH || "/",
  trailingSlash: "always",
  devToolbar: { enabled: false },
  prefetch: true,
  integrations: [offlineCache()],
  vite: {
    define: { "import.meta.env.COMMIT_TIME": JSON.stringify(commitTime ?? "") },
  },
});
