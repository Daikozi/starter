import { execSync } from "node:child_process";
import { readFileSync } from "node:fs";

const { engines } = JSON.parse(
  readFileSync(new URL("../package.json", import.meta.url), "utf8"),
);

function check(tool, version) {
  if (version === engines[tool]) return;
  console.error(`Expected ${tool} ${engines[tool]}, found ${version || "no matching executable"}.`);
  process.exitCode = 1;
}

check("node", process.versions.node);
const manager = process.env.npm_config_user_agent?.split(" ")[0];
check("pnpm", manager?.replace(/^pnpm\//, ""));

let npm;
try {
  npm = execSync("npm --version", { encoding: "utf8" }).trim();
} catch {
  // Report missing npm with the other version mismatches.
}
check("npm", npm);

if (process.exitCode) {
  console.error("Use the versions in package.json and run project commands with pnpm.");
}
