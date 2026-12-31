import { execFileSync } from "node:child_process";
import { homedir } from "node:os";
import { join, resolve } from "node:path";

const generator = join(homedir(), "code/wedding-upload-generator/generate.mjs");
execFileSync(
  process.execPath,
  [generator, resolve("public/upload-policy.enc.json")],
  {
    stdio: "inherit",
    env: { HOME: homedir(), WEDDING_PASSWORD: process.env.WEDDING_PASSWORD },
  },
);
delete process.env.WEDDING_PASSWORD;
execFileSync("npm", ["run", "build", "--", ...process.argv.slice(2)], {
  stdio: "inherit",
});
