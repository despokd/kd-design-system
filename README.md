# KD Design System

Shared components for personal websites, for Svelte and Vue. Version 1.0.0 is named "Neon Genesis Evangelion", after the anime series that inspired its look. This project is not affiliated with its rights holders.

**Status:** alpha. Button and ThemeSwitch exist, nothing is published to npm yet. See the [plan](docs/plan.md).

| Package | Content |
| --- | --- |
| `@despokd/kd-design-system` | CSS, tokens, fonts, shared TypeScript |
| `@despokd/kd-design-system-svelte` | Svelte 5 components |
| `@despokd/kd-design-system-vue` | Vue 3 components |

## Development

Requires Node 22.12 or newer.

```sh
npm install
npm run build
npm run storybook:svelte   # port 6006
npm run storybook:vue
```

## Using it

Load `@despokd/kd-design-system/base.css` once, and `fonts.css` if the site does not bring its own fonts. Components load their own CSS.

A Vue site that prerenders with Vite has to bundle the packages, because Node cannot load CSS: `ssr: { noExternal: [/^@despokd\/kd-design-system/] }`. Svelte sites need no setting.

### Theme switch

`ThemeSwitch` offers System, Dark and Light, and remembers the choice for the website. Load its script in the `head`, before the stylesheets, so that a stored choice never flashes. With Vite, for example, as text for an inline `<script>`:

```js
import themeInit from "@despokd/kd-design-system/theme-init.js?raw";
```

`onThemeChange()` from `@despokd/kd-design-system` passes the choice on to other libraries. Code that asks `prefers-color-scheme` ignores the switch.

Working on this repository with a coding agent? Start with [AGENTS.md](AGENTS.md).
