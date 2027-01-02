# KD Design System

Shared components for personal websites: web components for any page, and native packages for Svelte and Vue. Version 1.0.0 is named "Neon Genesis Evangelion", after the anime series that inspired its look. This project is not affiliated with its rights holders.

**Status:** 1.4.0. ActionMenu, Alert, AppHeader, Article, Avatar, Breadcrumb, Button, Counter, DateField, EmbedFrame, EmptyState, ErrorPage, FieldGroup, FilterGroup, FloatingBar, Footer, IconButton, Link, LinkHub, Loading, Mention, Modal, MultiSelect, Panel, Row, SearchResults, Switch, Tag, TextField, ThemeSwitch, Tile, Title and Toast exist, more are planned. See the [plan](docs/plan.md).

| Package | Content |
| --- | --- |
| `@despokd/kd-design-system` | Web components, CSS, tokens, fonts |
| `@despokd/kd-design-system-svelte` | Svelte 5 components |
| `@despokd/kd-design-system-vue` | Vue 3 components |

## Development

Requires Node 22.12 or newer.

```sh
npm install
npm run build
npm run storybook          # web components, port 6005
npm run storybook:svelte   # port 6006
npm run storybook:vue      # port 6007
```

## Using it

```html
<link rel="stylesheet" href="/kd/kd.css" />
<script type="module" src="/kd/kd.js"></script>

<kd-button variant="secondary">Copy code</kd-button>
```

`kd.js` and `kd.css` are in the `dist` folder of the package and need no build step. With a bundler, import only what you use: `import "@despokd/kd-design-system/button"`.

With a bundler or a framework, load `base.css` once, and the other files when the site needs them. Components load their own CSS.

```js
import "@despokd/kd-design-system/reset.css";
import "@despokd/kd-design-system/base.css";
import "@despokd/kd-design-system/fonts.css";
import "@despokd/kd-design-system/print.css";
```

| File | Content |
| --- | --- |
| `reset.css` | Evens out browsers: `box-sizing`, no margins, form fonts, focus ring, smooth scrolling unless the visitor wants less motion. It sits in the cascade layer `kd-reset`, so every other rule wins. |
| `base.css` | Tokens, page defaults for `class="kd"`, and `kd-visually-hidden` for text that only screen readers need. |
| `fonts.css` | All fonts KD names: titles, interface, code and Japanese signs (`--kd-font-sign`, only the characters listed in the file). Browsers load a font when a page uses it. |
| `print.css` | Rules for paper, with `kd-print-hidden` and `kd-print-only`. The site sets its own `@page`. |
| `code.css` | Colours for highlighted code inside an Article, for the class names of highlight.js. |

A Vue site that prerenders with Vite has to bundle the packages, because Node cannot load CSS: `ssr: { noExternal: [/^@despokd\/kd-design-system/] }`. Svelte sites need no setting.

### Theme switch

`ThemeSwitch` offers System, Dark and Light, and remembers the choice for the website. Load its script in the `head`, before the stylesheets, so that a stored choice never flashes. With Vite, for example, as text for an inline `<script>`:

```js
import themeInit from "@despokd/kd-design-system/theme-init.js?raw";
```

`onThemeChange()` from `@despokd/kd-design-system/shared` passes the choice on to other libraries. Code that asks `prefers-color-scheme` ignores the switch.

Working on this repository with a coding agent? Start with [AGENTS.md](AGENTS.md).
