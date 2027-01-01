// Collects the built Storybooks into one folder for components.kdomaratius.de.
import { cp, rm } from "node:fs/promises";

const out = "dist/site";

await rm(out, { recursive: true, force: true });
await cp("site", out, { recursive: true });
for (const name of ["svelte", "vue"]) {
  await cp(`packages/${name}/storybook-static`, `${out}/${name}`, {
    recursive: true,
  });
}
