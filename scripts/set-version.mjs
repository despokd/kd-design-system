// Gives all packages one new version: `npm run set-version -- minor`.
// Takes major, minor, patch, prerelease or an exact version such as 1.0.0.
import { execFileSync } from "node:child_process";

const npm = (...args) =>
  execFileSync("npm", args, { encoding: "utf8", stdio: ["ignore", "pipe", 2] });

const [change] = process.argv.slice(2);
if (!change) {
  console.error("Missing: major, minor, patch, prerelease or a version");
  process.exit(1);
}

// npm does the counting. Its own update of the workspaces would look for the
// old version of core in the registry, so the dependency changes first.
npm(
  "version",
  change,
  "--workspaces",
  "--no-git-tag-version",
  "--no-workspaces-update",
  "--preid=alpha",
);
const core = "@despokd/kd-design-system";
const version = JSON.parse(npm("pkg", "get", "version", "-w", core))[core];
npm(
  "pkg",
  "set",
  `dependencies.${core}=${version}`,
  "-w",
  `${core}-svelte`,
  "-w",
  `${core}-vue`,
);
npm("install", "--package-lock-only", "--no-audit", "--no-fund");
execFileSync("node", ["scripts/release-tag.mjs"], { stdio: "inherit" });
console.log(version);
