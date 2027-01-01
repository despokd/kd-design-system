// Prints the npm tag for the current version: `alpha` for 1.0.0-alpha.0,
// `latest` for 1.0.0. Fails when the packages do not share one version.
import { readFile } from "node:fs/promises";

const [core, ...others] = await Promise.all(
  ["core", "svelte", "vue"].map(async (name) =>
    JSON.parse(
      await readFile(
        new URL(`../packages/${name}/package.json`, import.meta.url),
        "utf8",
      ),
    ),
  ),
);

for (const { name, version, dependencies } of others) {
  if (version !== core.version || dependencies[core.name] !== core.version) {
    console.error(`${name} does not match ${core.name} ${core.version}`);
    process.exit(1);
  }
}

console.log(/-([a-z]+)/.exec(core.version)?.[1] ?? "latest");
