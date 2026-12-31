// Collects the test page and both Storybooks in one static folder: preview/
import { cpSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const root = join(import.meta.dirname, "..");
const out = join(root, "preview");
const views = [
  ["test-page", "Test page", "apps/test-page/dist"],
  ["storybook-svelte", "Storybook, Svelte", "packages/svelte/storybook-static"],
  ["storybook-vue", "Storybook, Vue", "packages/vue/storybook-static"],
];

rmSync(out, { recursive: true, force: true });
for (const [id, , source] of views)
  cpSync(join(root, source), join(out, id), { recursive: true });
for (const file of ["kd.css", "fonts.css", "fonts"])
  cpSync(join(root, "packages/core/dist", file), join(out, file), {
    recursive: true,
  });

writeFileSync(
  join(out, "index.html"),
  `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<title>KD button preview</title>
<meta name="claude:search" content="Preview of the KD design system button. Switch between a test page with every variant from the Svelte and Vue packages, and the two Storybooks with one story per state. Black control-room look with orange buttons, also in light.">
<meta name="viewport" content="width=device-width, initial-scale=1">
<link rel="stylesheet" href="./kd.css">
<link rel="stylesheet" href="./fonts.css">
<style>
body { display: flex; flex-direction: column; height: 100dvh; margin: 0; }
nav { display: flex; flex-wrap: wrap; gap: var(--kd-space-1); padding: var(--kd-space-1); border-bottom: 1px solid var(--kd-border); }
iframe { flex: 1; width: 100%; min-height: 0; border: 0; }
</style>
</head>
<body class="kd">
<nav aria-label="Views">
${views.map(([id, title]) => `<a class="kd-button kd-button--secondary" href="#${id}">${title}</a>`).join("\n")}
</nav>
<iframe title="Test page" src="./test-page/index.html"></iframe>
<script>
const links = [...document.querySelectorAll("nav a")];
const frame = document.querySelector("iframe");
function show() {
  const link = links.find((item) => item.hash === location.hash) ?? links[0];
  for (const item of links) {
    item.classList.toggle("kd-button--primary", item === link);
    item.classList.toggle("kd-button--secondary", item !== link);
    if (item === link) item.setAttribute("aria-current", "page");
    else item.removeAttribute("aria-current");
  }
  const src = "./" + link.hash.slice(1) + "/index.html";
  if (frame.getAttribute("src") !== src) {
    frame.title = link.textContent;
    frame.src = src;
  }
}
addEventListener("hashchange", show);
show();
</script>
</body>
</html>
`,
);
