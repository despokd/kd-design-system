// Waits until all packages are on npm in the current version.
// Usage: node scripts/wait-for-npm.mjs <minutes>
import { readdir, readFile } from "node:fs/promises";
import { setTimeout } from "node:timers/promises";

const registry = process.env.NPM_REGISTRY ?? "https://registry.npmjs.org";
const end = Date.now() + Number(process.argv[2]) * 60_000;
const packages = new URL("../packages/", import.meta.url);

for (const directory of await readdir(packages)) {
  const { name, version } = JSON.parse(
    await readFile(new URL(`${directory}/package.json`, packages), "utf8"),
  );
  const url = `${registry}/${name.replace("/", "%2f")}/${version}`;
  while (!(await fetch(url)).ok) {
    if (Date.now() > end) {
      console.error(`${name} ${version} is not on npm yet`);
      process.exit(1);
    }
    await setTimeout(30_000);
  }
  console.log(`${name} ${version} is on npm`);
}
