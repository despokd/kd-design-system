// Joins structure and theme into one stylesheet per component, so a site
// loads only the CSS of the components it imports.
import { cp, mkdir, readdir, readFile, writeFile } from "node:fs/promises";

const css = new URL("../css/", import.meta.url);
const dist = new URL("../dist/", import.meta.url);
const read = (path) => readFile(new URL(path, css), "utf8");
const write = (path, content) => writeFile(new URL(path, dist), content);

await mkdir(new URL("css/", dist), { recursive: true });

const base = [await read("theme/tokens.css"), await read("base.css")].join(
  "\n",
);
await write("base.css", base);
await write("fonts.css", await read("theme/fonts.css"));
await write("reset.css", await read("reset.css"));
await write("print.css", await read("print.css"));
await write("code.css", await read("theme/code.css"));
await cp(new URL("theme/fonts/", css), new URL("fonts/", dist), {
  recursive: true,
});

// Next to the stylesheets of the components, which name them as "./<file>"
await cp(new URL("theme/graphics/", css), new URL("css/", dist), {
  recursive: true,
});

await cp(new URL("../src/theme-init.js", css), new URL("theme-init.js", dist));

const structure = await readdir(new URL("structure/", css));
const theme = await readdir(new URL("theme/components/", css));
if (structure.join() !== theme.join())
  throw new Error("css/structure and css/theme/components must match");

const all = [base];
for (const file of structure) {
  const content = [
    await read(`structure/${file}`),
    await read(`theme/components/${file}`),
  ].join("\n");
  all.push(content);
  await write(`css/${file}`, content);
}
await write("kd.css", all.join("\n").replaceAll('url("./', 'url("./css/'));

// Lets TypeScript resolve `import "@despokd/kd-design-system/css/button.css"`
await write("css.d.ts", "export {};\n");
