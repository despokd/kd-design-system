// Collects the built Storybooks into one folder for components.kdomaratius.de.
import { createHash } from "node:crypto";
import { cp, readdir, readFile, rm, writeFile } from "node:fs/promises";

const out = "dist/site";

await rm(out, { recursive: true, force: true });
await cp("site", out, { recursive: true });
// The start page is made of KD's own web components
for (const file of [
  "kd.css",
  "kd.js",
  "reset.css",
  "fonts.css",
  "fonts",
  "theme-init.js",
  "css/error-page.svg",
  "css/error-page-target.svg",
])
  await cp(`packages/core/dist/${file}`, `${out}/kd/${file}`, {
    recursive: true,
  });

// The web server lets browsers keep these files for up to a day. A version in
// each address makes the page load the files it was built with.
const hash = createHash("sha256");
const files = await readdir(`${out}/kd`, { recursive: true });
for (const file of files.sort())
  if (/\.\w+$/.test(file)) hash.update(await readFile(`${out}/kd/${file}`));
const version = hash.digest("hex").slice(0, 8);
for (const [file, address] of [
  ["index.html", /(?<=(?:src|href)=")kd\/[^"]+/g],
  ["kd/fonts.css", /(?<=url\(")[^"]+/g],
]) {
  const text = await readFile(`${out}/${file}`, "utf8");
  if (!address.test(text)) throw new Error(`No addresses found in ${file}`);
  await writeFile(`${out}/${file}`, text.replace(address, `$&?v=${version}`));
}

const sites = { "web-components": "core", svelte: "svelte", vue: "vue" };
for (const [path, name] of Object.entries(sites)) {
  await cp(`packages/${name}/storybook-static`, `${out}/${path}`, {
    recursive: true,
  });
}
