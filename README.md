# KD Design System

Shared components for personal websites, for Svelte and Vue. Version 1.0.0 is named "Neon Genesis Evangelion", after the anime series that inspired its look. This project is not affiliated with its rights holders.

**Status:** alpha. Button is the first component, nothing is published to npm yet. See the [plan](docs/plan.md).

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
npm run storybook:vue      # port 6007
```

While a Storybook runs, `addon-mcp` offers it to coding agents at `/mcp`. To connect Claude Code:

```sh
claude mcp add --transport http kd-svelte http://localhost:6006/mcp
claude mcp add --transport http kd-vue http://localhost:6007/mcp
```

## Using it

Load `@despokd/kd-design-system/base.css` once, and `fonts.css` if the site does not bring its own fonts. Components load their own CSS.

A Vue site that prerenders with Vite has to bundle the packages, because Node cannot load CSS: `ssr: { noExternal: [/^@despokd\/kd-design-system/] }`. Svelte sites need no setting.

Working on this repository with a coding agent? Start with [AGENTS.md](AGENTS.md).
