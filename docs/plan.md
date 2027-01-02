# Plan: KD as a monorepo

This plan defines what gets built and in which order.

## Summary

- Three npm packages in one repository, all in TypeScript: web components as the default, a Svelte package and a Vue package. The default package also holds everything the other two share.
- The packages contain generic components only. Site-specific ones, such as a contact row, are composed in the website that needs them. Storybook shows them as recipes.
- Storybook is both catalogue and test surface: the same Playwright tests run against all three versions.
- A website ships only the CSS of the components it uses.
- The visual design is a replaceable theme. 1.x is "Neon Genesis Evangelion"; a later major version can look entirely different while component names, props and slots stay.

## Who uses KD

| Website | Stack | UI today | Package |
| --- | --- | --- | --- |
| kdomaratius.de | Svelte 5, Rollup | Carbon | Svelte |
| gather-games | Svelte 5, Rollup | Carbon | Svelte |
| linky | SvelteKit 3 | Flowbite, Tailwind | Svelte |
| tequilian.de | SvelteKit 3 | own SCSS | Svelte |
| contact-reader | Vue 3.5, Vite | Vuetify 4 | Vue |

## Structure

```
kd-design-system/
├─ AGENTS.md, CLAUDE.md
├─ .agents/skills/          instructions for recurring work
├─ docs/                    this plan, frontend rules, one file per theme
├─ packages/
│  ├─ core/                 @despokd/kd-design-system, with .storybook/
│  │  ├─ css/structure/     layout and states, no look
│  │  ├─ css/theme/         token values, fonts, shapes, decoration
│  │  ├─ src/               prop types, class names, framework-free logic
│  │  └─ src/elements/      web components
│  ├─ svelte/               @despokd/kd-design-system-svelte, with .storybook/
│  └─ vue/                  @despokd/kd-design-system-vue, with .storybook/
├─ stories/                 preview settings shared by all Storybooks
└─ e2e/                     Playwright tests, written once for all
```

npm workspaces are enough. All websites use npm, and three packages do not need Nx or Turborepo.

### Native packages or wrappers around web components?

| | Shared core, native components (**recommended**) | Web components with thin wrappers | Two separate packages |
| --- | --- | --- | --- |
| Look | once, in core | once, in core | twice |
| Markup | per framework | once | per framework |
| Prerendered pages | plain HTML | extra work, otherwise content appears only with JavaScript | plain HTML |
| Slots, forms, types | as usual in the framework | workarounds, mainly for form fields | as usual |
| Maintenance | two short templates per component | one component, two wrappers | everything twice |

Most components are markup and CSS, and the browser handles dialogs, disclosure and menus (`dialog`, `details`). Only the short template is repeated. Logic such as image cropping, the counter or theme mode lives once in `core`. Tests keep all versions identical.

### Web components

The package without a suffix gives web components, so a site needs no framework and no decision to start: `<kd-button variant="secondary">Copy code</kd-button>`.

- **No shadow DOM.** An element renders the same markup and classes as the Svelte and Vue versions, so CSS, theme and tests are the same. Labels and form submission work across elements, and the text is readable before the script runs.
- **No library.** `define()` in `core/src/elements/define.ts` is all there is: attributes, properties, slots.
- **Limit:** in prerendered pages the look appears once the script has run. Svelte and Vue sites therefore use their own package, which also avoids conflicts when the framework changes children.
- `custom-elements.json` describes tags, attributes and slots for editors and Storybook. The build derives it from the prop types.
- `@despokd/kd-design-system` registers all tags, `@despokd/kd-design-system/button` only one. Registering is a side effect that a bundler must keep, so sites that care about size import one by one.
- `kd.js` and `kd.css` contain everything for pages without a build step.
- `@despokd/kd-design-system/shared` holds types and logic without registering anything. Svelte and Vue build on it.

### Usage

```svelte
<script lang="ts">
  import "@despokd/kd-design-system/base.css";
  import { Button } from "@despokd/kd-design-system-svelte";
</script>
<Button variant="secondary">Copy code</Button>
```

```vue
<script setup lang="ts">
import "@despokd/kd-design-system/base.css";
import { Button } from "@despokd/kd-design-system-vue";
</script>
<template><Button variant="secondary">Copy code</Button></template>
```

```html
<link rel="stylesheet" href="/kd/kd.css" />
<script type="module" src="/kd/kd.js"></script>
<kd-button variant="secondary">Copy code</kd-button>
```

`base.css` holds tokens and page defaults and is loaded once. `reset.css`, `fonts.css`, `print.css` and `code.css` are optional, see the README. Everything else arrives with the component.

### CSS tree shaking

A website ships the CSS of the components it uses, including the theme's part, and nothing else.

- The core build joins structure and theme into one file per component, for example `css/button.css`.
- Each component in every package imports its own file. If the component is dropped, its CSS goes with it.
- The packages keep one output file per component and declare `"sideEffects": ["**/*.css"]`, so bundlers may drop unused components but never the CSS of used ones.
- A component styles only its own classes. A parent changes a child through its props or `--kd-*` variables, never through the child's class. This keeps the result independent of the order in which files load.
- Components can also be imported one by one: `import Button from "@despokd/kd-design-system-svelte/Button"`.
- `kd.css` with everything exists for pages without a build step. Websites with a bundler do not use it.

**One adjustment in the Rollup sites:** the small `css` plugin in the build of kdomaratius.de collects every stylesheet Rollup has read, including those of dropped components. In the trial, the shared import therefore shipped all CSS. Single imports work as they are; keeping only stylesheets whose importer is in the final bundle fixes the shared import too. The plugin in gather-games follows the same approach and needs the same check. Both changes belong to the integration steps 6 and 7.

The packages have no runtime dependency except `@despokd/kd-design-system`. Svelte and Vue are peer dependencies.

## Replaceable design

A future major version may replace the whole look, for example with one inspired by Group B rally cars. The structure prepares for that; no second theme is planned now.

| Part | Lives in | In a new major version |
| --- | --- | --- |
| Token values, fonts, shapes, borders, motion, decoration | `css/theme/` | replaced |
| Design rules and tone | `docs/themes/<name>.md` | new file |
| Text and link of the `Mention` component | theme | replaced |
| Token names, layout, states | `css/structure/` | stay, exceptions listed in the migration notes |
| Component names, props, slots, events | `core`, `svelte`, `vue` | stay, exceptions listed in the migration notes |
| Behaviour and accessibility tests | `e2e/`, stories | stay and must pass unchanged |

Rules that make this work:

- **Names describe purpose, not look.** `accent` instead of orange, `variant="danger"` instead of striped, `OptionGrid` instead of `HexButton`.
- **The theme adds decoration through CSS.** Templates contain no hexagons, Japanese characters or warning stripes. A design that needs extra markup gets it through a neutral slot.
- **One theme per major version.** Websites choose the design by choosing the major version and upgrade when they are ready. Shipping several themes at once would mean testing every component in each of them.
- **The previous major version** gets fixes on its own branch as long as a website uses it.

The vertical slice (step 5) proves the split: Button, Modal and Tile are also rendered with a deliberately different throwaway theme. If that requires a template change, the split is wrong and gets fixed before more components follow.

### Token names

| Artifact today | In the packages |
| --- | --- |
| `ground`, `panel`, `panel-raised` | `surface`, `surface-1`, `surface-2` |
| `ink`, `ink-muted`, `line` | `text`, `text-muted`, `border` |
| `signal`, `signal-text`, `on-fill` | `accent`, `accent-text`, `on-accent` |
| `go` | `success`, `focus` |
| `stop`, `stop-text`, `stop-ground` | `danger`, `danger-text`, `danger-surface` |
| `paper`, `paper-line`, `unlit` | `inverse`, `inverse-border`, `inactive` |

`code-…`, `space-…` and `control` keep their names. In CSS every token gets the prefix `--kd-`, so it cannot collide with a website's own variables.

## Components

### Three levels

1. **Primitive:** one element with one job, such as Button or TextField.
2. **Pattern:** a generic arrangement with named slots, such as Tile or Row. It knows media, title and actions, but no contacts or games.
3. **Recipe:** a site-specific component made of levels 1 and 2. It lives in the website, not in the packages. Storybook shows it under "Recipes" as an example, and it is tested there.

Rules:

- A package component carries no domain word in its name, props or slots.
- A recipe needs no CSS of its own except layout. If that is not enough, the pattern lacks a slot or variant, and the extension belongs in the package.
- When two websites need the same recipe, look for a generic pattern inside it.

### Mapping of the current components

The [KD artifact](https://claude.ai/artifact/BcFCdETCRzAsM8dcYPeSL5) has 49 components. 41 move into the packages and 8 become recipes. Seven generic ones are added because the recipes need them, which makes 48 package components. Breadcrumb and ErrorPage came later, so there are 50.

| Level | Components |
| --- | --- |
| Primitives | Button, IconButton, Link, Title, Tag, StatusBadge, Loading, Avatar, Media, TextField, Toggle, **Checkbox**, **Slider**, Grid |
| Patterns, content | Tile, **Row**, **Disclosure**, Panel, FeatureTile, CodeBlock, Article, EmptyState, EmbedFrame, Mention |
| Patterns, input | FilterGroup, MultiSelect, DateField, FieldGroup, FileUpload, SearchResults, ImageCrop, OptionGrid, **Switch**, ThemeSwitch |
| Patterns, feedback | ErrorPage, Alert, Toast, Modal, Steps, Counter, StatusGroup |
| Patterns, navigation | AppHeader, Breadcrumb, Navigation, **LinkHub**, SideNav, Footer, FloatingBar, ActionMenu |

**Bold** is new. Seven are renamed because the old name describes one use or the current look:

| Artifact | Package | Reason |
| --- | --- | --- |
| Portrait | Media | any image with ratio, fallback and treatment |
| ProjectSlab | FeatureTile | not only projects, not always a slab |
| TitleCard | Title | the title card is the 1.x look |
| HexButton | OptionGrid | the hexagon is the 1.x look |
| SegmentCounter | Counter | the segment display is the 1.x look |
| Switch | Toggle | turns one thing on or off; Switch now chooses between named options |
| TrioStatus | StatusGroup | the triangle layout is the 1.x look |

ErrorPage is for 404 and other errors that fill a page. Its graphic belongs to the theme: an SVG file in `css/theme/graphics`, used as a mask, so that it takes the colours of the theme. Mention is one line for the footer; the theme decides which work it names. Panel has no head yet, because no website needs one.

| Recipe | Composed of | Website |
| --- | --- | --- |
| ContactRow | Row, Avatar, Link, IconButton, Modal (question before deleting) | contact-reader |
| FormDialog | Modal, TextField, MultiSelect, DateField, FieldGroup, IconButton, Button | contact-reader |
| GameTile | Tile, Tag, Button | gather-games |
| InlineForm | TextField, Button | gather-games |
| LinkCard | Tile, Media | kdomaratius.de |
| LinkPage | AppHeader, Title, Alert, LinkHub, Avatar, Article, Footer, Switch (language), ThemeSwitch | linky |
| ReferenceRow | Row, Media, Title | kdomaratius.de |
| SnippetRow | Disclosure, Tag, CodeBlock | kdomaratius.de |

Switch shows its options `inline` or as a `dropdown`. ThemeSwitch is a Switch that offers System, Dark and Light on every website. Behaviour and adoption per website: [theme-switch.md](theme-switch.md).

Carbon components that the artifact only lists as planned get built once a website needs them.

## Site-driven constraints

These rules exist because of how one website or tool works today. They are **changeable**: when the reason is gone, drop the rule here and in `AGENTS.md`.

| Rule today | Reason | Can go when |
| --- | --- | --- |
| `fonts.css` is separate from `base.css` | the CSS build of kdomaratius.de does not rewrite font URLs, so the files are copied to `public/` | that build handles URLs |
| Fonts are self-hosted | the Content-Security-Policy of kdomaratius.de and gather-games blocks font CDNs | those policies change |
| Published packages have no `engines` field | linky installs with `engine-strict` and accepts Node 22 | linky requires the same Node version as KD |
| CSS stays outside cascade layers, except `reset.css`, which has to lose against everything | Carbon's unlayered CSS would override layered rules | no website loads Carbon |
| Components render without `window` or `document` | linky and tequilian.de are prerendered | no website prerenders |
| TypeScript 6.0 | `vue-tsc` 3.4 does not start with TypeScript 7.1, and `typescript-eslint` only allows versions below 6.1 | both support 7 |

## TypeScript

- `strict`, no `any` in public types. Prop types exist once in `core`, and all packages use them.
- Checked with `tsc`, `svelte-check` and `vue-tsc`. `core` is built with `tsc`, plus Vite for `kd.js`, Svelte with `svelte-package`, Vue with Vite plus `vue-tsc` for the types.
- Development runs on Node 24, which `@sveltejs/package` 4 requires.

## Language

Code, comments, docs, stories, tests and default texts such as "Close" are English. Every default text is a prop, so the websites pass their own translations.

## Storybook

- Storybook 11, one each for web components, Svelte and Vue, because a Storybook renders a single framework.
- Titles, story names and texts are the same in all. The story files live in `packages/*/stories/`, outside `src/` so that they are not published. A script compares the story lists of all Storybooks and fails on differences.
- `addon-docs` creates a page per component from the stories and the JSDoc comments on the prop types in `core`. There are no hand-written docs pages.
- Sections: Foundations, Primitives, Patterns, Recipes. The toolbar switches between dark and light with `addon-themes`, which sets `data-theme` as a website does.
- Each story shows one state. The `a11y` add-on checks accessibility during development.
- Svelte stories use `defineMeta` from `@storybook/svelte-vite`. The former add-on `addon-svelte-csf` breaks the build in version 11.
- Published as static pages at `components.kdomaratius.de`, with a start page in `site/`, made of KD's own web components, and the Storybooks under `/web-components/`, `/svelte/` and `/vue/`. Each works on its own under its path. `.github/workflows/deploy.yml` builds and uploads them on every push to `main`; `npm run build:site` produces the same folder locally, in `dist/site`. Browsers may keep scripts and styles for up to a day, so `build-site.mjs` adds a version to the addresses the start page loads; Storybook names its own files by content. The web server has to serve `index.html` for folders and must not fall back to the start page for unknown paths.

## e2e tests

Playwright opens the built Storybooks. Each test is written once and runs as the projects `core`, `svelte` and `vue`. Accessibility is the exception: `addon-vitest` runs every story of all Storybooks in the browser, once per theme, and `addon-a11y` fails the test on a finding. New stories are covered without writing a test.

There are no screenshot comparisons. Whether a component looks right, and the same in all packages, is checked by eye in the Storybooks.

| Check | What it protects | Scope |
| --- | --- | --- |
| Behaviour | mouse, keyboard, focus, forms, located by role and label | every interactive component |
| Accessibility | no findings from Storybook's `addon-a11y` (axe), with the rule `label-content-name-mismatch` switched on because axe ships it disabled | every story, dark and light |
| Parity | same stories in all packages | all |
| Narrow screens | nothing scrolls sideways at 320px | patterns and recipes |
| Reduced motion | displays stand still | Loading, Counter |
| CSS size | a site importing only Button contains no rule of any other component, checked for shared and single imports | Rollup, SvelteKit and Vite Vue test sites |
| Package | `npm pack`, install into a small Rollup, SvelteKit and Vite Vue site, build, open the static page without JavaScript | each package |

- **Browsers:** Chromium on every pull request. Firefox and WebKit as well on `main` and before each release.
- **Server:** `sirv` serves the Storybooks. In the trial, `vite preview` kept its lock when runs followed each other quickly.
- **Unit tests** only for calculations in `core`, such as dates without a year or image cropping.

### Accessibility evidence

`AGENTS.md` makes [A11Y.md](https://raw.githubusercontent.com/fecarrico/A11Y.md/main/docs/en/A11Y.md) binding. Beyond rules for code it asks for evidence, which becomes part of every published version and of the public Storybook:

- `REPORT.md` with the checks and measured contrast pairs, `A11Y-DECISIONS.md` for choices between equal solutions, `EXCEPTIONS.md` for accepted deviations. All are created from the templates of A11Y.md.
- Its static check `verify-a11y.py` runs in CI, from a copy with a fixed version.
- Someone other than the author of the code repeats the checks, at least an agent in a new session. Otherwise the report cannot say "pass".
- A person tests with a screen reader, the keyboard and voice control. Automated tests do not replace this.

A11Y.md recommends established libraries for complex widgets. KD has no runtime dependencies and builds SearchResults and ImageCrop itself, so both follow the complete WAI-ARIA pattern where one exists and get the manual test first.

### CI

One workflow per pull request: lint and types, build packages and Storybooks, next to it the accessibility tests, then the e2e tests for the three packages in parallel. Merging requires all of it to be green.

## AGENTS.md, frontend instructions and skills

These files come with this plan:

- `AGENTS.md`: what every session needs to know. `CLAUDE.md` only imports it.
- `docs/frontend.md`: CSS, accessibility, component API, web components, Svelte and Vue. Holds across major versions.
- `docs/themes/neon-genesis-evangelion.md`: design rules of 1.x.
- `.agents/skills/`: `add-component`, `compose-recipe`, `release`, `write-e2e-test`. `.claude/skills` is a symlink to this folder.

Later, `@despokd/kd-design-system` ships a short guide that each website's `AGENTS.md` points to, so agents there know the components and how to compose recipes.

## Versions and publishing

- All three packages always share one version. 1.0.0 is named "Neon Genesis Evangelion"; `1.0.0-alpha.0` came before it. The skill `release` raises the version.
- **Major:** a new design, or a breaking change to the API. A new design gets a name, and the release includes migration notes.
- **Minor:** new components, variants, slots. **Patch:** fixes.
- A GitHub Action, started by hand, uploads to npm's review queue, and a maintainer approves the version there. It uses trusted publishing instead of a stored token, except for the first version: [release.md](release.md).
- Each version on npm gets the git tag `v<version>` and a GitHub release, created by the same Action right after the upload.

## Order of work

1.0.0 contains the components linky needs. The steps after that bring minor versions.

Each step is one pull request or several small ones. A component is done only when web component, Svelte, Vue, stories and tests exist.

1. **Scaffold and Button (done):** workspaces, TypeScript, lint, CI, tokens and fonts from the artifact, Storybooks. From here on the repository is the source, and the artifact only follows.
2. **Web components (done):** the default package, with Button and ThemeSwitch.
3. **ThemeSwitch:** the component is done. Open from the [plan](theme-switch.md): linky. Independent of the slice, either can come first.
4. **linky (components done):** AppHeader, Article, Avatar, Footer, Link, Title, a full-width Button and the recipe LinkPage. AppHeader, Footer and ThemeSwitch have a `minimal` variant that follows the small header and footer linky has today. The website runs on 1.0.0. 1.1.0 adds Alert, LinkHub and Switch for its new start page.
5. **Vertical slice:** Modal, Media, Tile and the recipe LinkCard, with every kind of test from the table and the throwaway theme. After this it is clear whether the structure holds.
6. **kdomaratius.de:** all components that homepage draft D needs. Then integration into the website.
7. **gather-games (components done):** Tile, Tag, Loading, SearchResults, EmbedFrame and the recipe GameTile. The website also needs TextField and Modal, which come with the components of contact-reader.
8. **contact-reader (components done):** IconButton, TextField, MultiSelect, DateField, FieldGroup, Modal, Row, Toast, ActionMenu, a navigation slot for AppHeader and the recipes ContactRow and FormDialog. 1.3.0 contains them together with those of step 7. ImageCrop is not built: the site keeps its cropper, inside a Modal.
9. **tequilian.de (component done):** FloatingBar, and `current` on Link for the navigation inside it. It has one slot; the site decides what goes in. 1.2.0 adds both.
10. **Shared base (components done):** 1.4.0 adds `reset.css`, `print.css`, `code.css`, the fonts for code and signs, Breadcrumb, Counter, EmptyState, ErrorPage, FilterGroup, Mention and Panel. Every website then uses them instead of its own rules, with ErrorPage as its 404 page, Breadcrumb on its sub-pages and Mention in its footer.

## What was verified

A throwaway trial with one button confirmed the setup, and nothing beyond it:

- Core, Svelte and Vue packages build with TypeScript 6.0.3 and emit types. `vue-tsc` crashes with 7.1.2.
- Storybook 11.1.2 builds for both frameworks, and the stories have the same id.
- With two components, Vite ships only the CSS of the imported one, in Svelte and Vue. With Rollup and the plugin of kdomaratius.de this works for single imports, and for the shared import after the adjustment.
- A single Playwright test with axe and one shared reference image passes against both Storybooks.

With the real Button in this repository:

- The accessibility tests fail as intended: a contrast fault planted in the light theme and a wrong `aria-label` were reported for both frameworks.
- The packed packages install into a small Vite site for Svelte and one for Vue, build, and prerender without a browser. Vue needs `ssr.noExternal` for that, see the README.
- A site that imports only Button contains no CSS of ThemeSwitch, in Vite for Svelte and Vue.

Still open: building in the real websites, packed packages in Rollup and SvelteKit, CSS tree shaking in SvelteKit and gather-games, Firefox and WebKit, swapping the theme.

## Open points

- **Homepage draft D** is not confirmed as the direction for kdomaratius.de. This only affects step 6.
