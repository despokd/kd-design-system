# AGENTS.md

KD is the shared design system for Kilian's websites: one framework-free core plus native Svelte and Vue packages. Version 1.0.0 is named "Neon Genesis Evangelion".

**Status: planning.** No package code exists yet. `docs/plan.md` (German) holds the architecture, component list, test plan and build order. Read it before any structural work, and update it in the same pull request when a decision changes.

## Architecture

- `packages/core` (`@despokd/kd`) owns everything both frameworks share: CSS, tokens, prop types, class names, logic. `packages/svelte` and `packages/vue` hold templates and framework wiring only.
- Before writing the same thing in both framework packages, move it to `core`.
- **Generic only.** Packages contain primitives (Button) and patterns (Tile, Row). Site-specific components are *recipes*: composed from KD parts, living in the website, shown here as stories under "Rezepte". Names, props and slots in the packages carry no domain words (contact, game, snippet).
- When a recipe needs CSS beyond layout, the pattern lacks a slot or variant. Extend the pattern.

## Parity

A component is done when Svelte, Vue, stories in both Storybooks and e2e tests exist, with identical markup, prop names and story ids. Ship both frameworks in one pull request.

## Constraints

- Stay on TypeScript 6.0: `vue-tsc` crashes on 7.x and `typescript-eslint` caps below 6.1.
- Zero runtime dependencies in published packages apart from `@despokd/kd`; `svelte` and `vue` are peer dependencies.
- Leave `engines` out of published packages. linky installs with `engine-strict`, so a Node 24 requirement would break installs on Node 22.
- Sites prerender. Importing or server-rendering a component must work without `window` or `document`.
- Keep KD's CSS outside cascade layers. The sites load unlayered CSS (Carbon), which would override layered rules.
- Fonts are self-hosted; the sites' CSP blocks font CDNs.
- Use npm workspaces. All packages share one version number.

## Where to look

- `docs/frontend.md`: design, CSS, accessibility, Svelte and Vue rules. Read before touching a component, style or story.
- `.agents/skills/add-component`: building or changing a package component.
- `.agents/skills/compose-recipe`: building something site-specific, or deciding whether it belongs in the packages.
- `.agents/skills/write-e2e-test`: writing, updating or debugging a Playwright test.

Skills live in `.agents/skills`; `.claude/skills` holds symlinks to them. Add a symlink with every new skill.

## Language

Code, comments, commits and agent docs are English. UI texts in stories are German, first person, informal ("du").
