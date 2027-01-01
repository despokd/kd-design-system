// All Storybooks must offer the same stories under the same ids.
import { readFile } from "node:fs/promises";

const packages = ["core", "svelte", "vue"];

const stories = async (name) => {
  const path = new URL(
    `../packages/${name}/storybook-static/index.json`,
    import.meta.url,
  );
  const { entries } = JSON.parse(await readFile(path, "utf8"));
  return new Set(
    Object.values(entries).map(({ id, title, name }) =>
      [id, title, name].join(" | "),
    ),
  );
};

const lists = await Promise.all(packages.map(stories));
const all = [...new Set(lists.flatMap((list) => [...list]))];
const missing = lists.flatMap((list, index) =>
  all
    .filter((story) => !list.has(story))
    .map((story) => `missing in ${packages[index]}: ${story}`),
);

if (missing.length || !all.length) {
  console.error(missing.join("\n") || "No stories found");
  process.exit(1);
}
console.log(`${all.length} entries match`);
