import { createHash } from "node:crypto";
import { readdir, readFile, writeFile } from "node:fs/promises";
import { join, relative, sep } from "node:path";
import { fileURLToPath } from "node:url";

const firstPages = ["schedule/", "seating/", "seating/tables/", "", "welcome/"];

function downloadOrder(path) {
  const first = firstPages.indexOf(path);
  if (first !== -1) return first;
  if (path.startsWith("seating/tables/")) return firstPages.length + 1;
  return firstPages.length;
}

export default function offlineCache() {
  return {
    name: "wedding-offline-cache",
    hooks: {
      "astro:build:done": async ({ dir }) => {
        const output = fileURLToPath(dir);
        const entries = await readdir(output, {
          recursive: true,
          withFileTypes: true,
        });
        const paths = entries
          .filter((entry) => entry.isFile())
          .map((entry) =>
            relative(output, join(entry.parentPath, entry.name)).split(sep).join("/"))
          .filter((path) =>
            path.endsWith("/index.html") ||
            path === "index.html" ||
            path === "manifest.webmanifest" ||
            path.startsWith("_astro/") ||
            path.startsWith("assets/"));
        const files = await Promise.all(
          paths.map(async (path) => {
            const bytes = await readFile(join(output, path));
            const integrity = "sha256-" + createHash("sha256").update(bytes).digest("base64");
            return [path.replace(/(^|\/)index\.html$/, "$1"), integrity];
          }),
        );
        files.sort(([a], [b]) => downloadOrder(a) - downloadOrder(b) || a.localeCompare(b));

        const worker = await readFile(
          new URL("../src/scripts/offline-worker.js", import.meta.url),
          "utf8",
        );
        const manifest = JSON.stringify(files);
        const release = createHash("sha256").update(manifest).update(worker).digest("hex").slice(0, 16);
        await writeFile(
          join(output, "service-worker.js"),
          `const RELEASE = ${JSON.stringify(release)};\nconst FILES = ${manifest};\n\n${worker}`,
        );
      },
    },
  };
}
