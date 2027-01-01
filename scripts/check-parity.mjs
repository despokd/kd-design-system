// Both Storybooks must offer the same stories under the same ids.
import { readFile } from "node:fs/promises";

const stories = async (name) => {
  const path = new URL(
    `../packages/${name}/storybook-static/index.json`,
    import.meta.url,
  );
  const { entries } = JSON.parse(await readFile(path, "utf8"));
  return Object.values(entries).map(({ id, title, name }) =>
    [id, title, name].join(" | "),
  );
};

const [svelte, vue] = await Promise.all([stories("svelte"), stories("vue")]);
const missing = [
  ...svelte.filter((s) => !vue.includes(s)).map((s) => `only Svelte: ${s}`),
  ...vue.filter((s) => !svelte.includes(s)).map((s) => `only Vue: ${s}`),
];

if (missing.length || !svelte.length) {
  console.error(missing.join("\n") || "No stories found");
  process.exit(1);
}
console.log(`${svelte.length} entries match`);
