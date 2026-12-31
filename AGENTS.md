# AGENTS.md

KD is a shared design system for personal websites: one framework-free core plus packages for Svelte, Vue and web components ("elements"). Version 1.0.0 is named "Neon Genesis Evangelion".

**Status: planning.** No package code exists yet. `docs/plan.md` holds the architecture, component list, test plan and build order. Read it before any structural work, and update it in the same pull request when a decision changes.

## Architecture

- `packages/core` (`@despokd/kd-design-system`) owns everything the other packages share: CSS, tokens, prop types, class names, logic. `packages/svelte`, `packages/vue` and `packages/elements` hold templates and wiring only.
- Before writing the same logic in a second package, move it to `core`.
- Svelte and Vue components are native. They do not wrap the web components. Elements render into the light DOM; reasons in "Web components" in `docs/plan.md`.
- **Generic only.** Packages contain primitives (Button) and patterns (Tile, Row). Site-specific components are *recipes*: composed from KD parts, living in the website, shown here as stories under "Recipes". Names, props and slots in the packages carry no domain words (contact, game, snippet).
- When a recipe needs CSS beyond layout, the pattern lacks a slot or variant. Extend the pattern.
- **The design is a replaceable theme.** A future major version may look entirely different. Names of components, props, slots and tokens describe purpose (`accent`, `danger`, `OptionGrid`), and everything that belongs to the current look stays in `packages/core/css/theme`.

## Frontend

When developing the frontend, follow strictly the accessibility rules in the file https://raw.githubusercontent.com/fecarrico/A11Y.md/main/docs/en/A11Y.md

## Parity

A component is done when Svelte, Vue, elements, stories in all three Storybooks and e2e tests exist, with identical markup, prop names and story ids. Ship all three in one pull request. Elements add only their host tag around the shared markup.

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

## Where to look

- `docs/frontend.md`: CSS, accessibility, component API, Svelte, Vue and elements rules. Read before touching a component, style or story.
- `docs/themes/neon-genesis-evangelion.md`: the look of 1.x. Read before changing anything visible.
- `.agents/skills/add-component`: building or changing a package component.
- `.agents/skills/compose-recipe`: building something site-specific, or deciding whether it belongs in the packages.
- `.agents/skills/write-e2e-test`: writing, updating or debugging a Playwright test.

New skills go in `.agents/skills`; `.claude/skills` is a symlink to that folder.

## Language

Everything in this repository is English: code, comments, docs, commits, pull requests, stories, tests and default component texts. Refer to people by role ("the maintainer"), not by name.
