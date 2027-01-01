// Collects the built Storybooks into one folder for components.kdomaratius.de.
import { cp, rm } from "node:fs/promises";

const out = "dist/site";

await rm(out, { recursive: true, force: true });
await cp("site", out, { recursive: true });
const sites = { "web-components": "core", svelte: "svelte", vue: "vue" };
for (const [path, name] of Object.entries(sites)) {
  await cp(`packages/${name}/storybook-static`, `${out}/${path}`, {
    recursive: true,
  });
}
