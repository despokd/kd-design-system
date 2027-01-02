# AGENTS.md

KD is a shared design system for personal websites: web components as the default package, plus native Svelte and Vue packages. Version 1.0.0 is named "Neon Genesis Evangelion".

**Status: 1.4.0.** ActionMenu, Alert, AppHeader, Article, Avatar, Breadcrumb, Button, Counter, DateField, EmbedFrame, EmptyState, ErrorPage, FieldGroup, FilterGroup, FloatingBar, Footer, IconButton, Link, LinkHub, Loading, Mention, Modal, MultiSelect, Panel, Row, SearchResults, Switch, Tag, TextField, ThemeSwitch, Tile, Title and Toast exist; the other components are planned. `docs/plan.md` holds the architecture, component list, test plan and build order. Read it before any structural work, and update it in the same pull request when a decision changes.

## Architecture

- `packages/core` (`@despokd/kd-design-system`) is the default package. It owns the web components and everything shared: CSS, tokens, prop types, class names, logic. `packages/svelte` and `packages/vue` hold templates and framework wiring only.
- Before writing the same thing in several packages, move it to `core`.
- **Generic only.** Packages contain primitives (Button) and patterns (Tile, Row). Site-specific components are *recipes*: composed from KD parts, living in the website, shown here as stories under "Recipes". Names, props and slots in the packages carry no domain words (contact, game, snippet).
- When a recipe needs CSS beyond layout, the pattern lacks a slot or variant. Extend the pattern.
- **The design is a replaceable theme.** A future major version may look entirely different. Names of components, props, slots and tokens describe purpose (`accent`, `danger`, `OptionGrid`), and everything that belongs to the current look stays in `packages/core/css/theme`.

## Frontend

When developing the frontend, follow strictly the accessibility rules in the file https://raw.githubusercontent.com/fecarrico/A11Y.md/main/docs/en/A11Y.md

## Parity

A component is done when web component, Svelte, Vue, stories in all Storybooks and e2e tests exist, with identical markup, prop names and story ids. Ship all three in one pull request.

## Constraints

- Zero runtime dependencies in published packages apart from `@despokd/kd-design-system`; `svelte` and `vue` are peer dependencies.
- **CSS stays tree-shakeable.** Each component imports its own stylesheet, and the packages keep one output file per component. Details: "CSS tree shaking" in `docs/plan.md`.
- Use npm workspaces. All packages share one version number.

### Changeable

These follow from how one website or tool works today. Keep them while the reason holds. When it no longer does, propose dropping the rule. Reasons and exit conditions: "Site-driven constraints" in `docs/plan.md`.

- TypeScript stays on 6.0.
- Published packages have no `engines` field.
- Components import and server-render without `window` or `document`.
- KD's CSS stays outside cascade layers.
- Fonts are self-hosted, in a stylesheet separate from `base.css`.

## Checks

`npm run lint`, `check` and `test:parity` are fast. `npm run test:a11y` checks every story with Storybook's `addon-a11y`, in dark and light; it needs `npm run build` first. `npm run test:e2e` tests the built Storybooks: run `build` and `build:storybook` first.

Update `REPORT.md` when a component or its contrast changes.

## Where to look

- `docs/frontend.md`: CSS, accessibility, component API, rules for web components, Svelte and Vue. Read before touching a component, style or story.
- `docs/themes/neon-genesis-evangelion.md`: the look of 1.x. Read before changing anything visible.
- `docs/theme-switch.md`: how the switch for system, dark and light works, and how each website adopts it.
- `docs/release.md`: publishing to npm.
- `.agents/skills/add-component`: building or changing a package component.
- `.agents/skills/compose-recipe`: building something site-specific, or deciding whether it belongs in the packages.
- `.agents/skills/release`: raising the version of all packages.
- `.agents/skills/write-e2e-test`: writing, updating or debugging a Playwright test.

New skills go in `.agents/skills`; `.claude/skills` is a symlink to that folder.

## Language

Everything in this repository is English: code, comments, docs, commits, pull requests, stories, tests and default component texts. Refer to people by role ("the maintainer"), not by name.
