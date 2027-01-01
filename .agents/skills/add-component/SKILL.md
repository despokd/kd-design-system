---
name: add-component
description: Build or change a KD package component in Svelte and Vue. Use for a new primitive or pattern, a new variant, prop or slot, or a fix that touches a component's markup or CSS.
---

# Add or change a component

Read `docs/frontend.md` first, then the A11Y.md rules linked in `AGENTS.md` including the guide its section 2.1 names for this component, and the current theme in `docs/themes/` when the change is visible.

1. **Place it.** Check `docs/plan.md` for the level and name. If the request is site-specific, switch to the `compose-recipe` skill. Done when you can describe the component without a domain word and without its current look.
2. **Search for overlap.** Look for an existing component that covers the need with one more variant or slot, and extend it if so.
3. **Core.** Write the prop types, the class builder and the CSS in `packages/core`: layout and states in `css/structure`, the look in `css/theme`. Put logic here as plain functions, with a unit test if it calculates something.
4. **Svelte and Vue.** Write both templates from the same markup, and import the component's stylesheet in each. Done when the rendered HTML matches: same elements, classes and attributes.
5. **Stories.** One story per state: every variant, disabled, error, empty, very long text. Use the same title, story names and texts in both Storybooks. Pass content as Svelte children and Vue slot args, without a custom render function, so `addon-docs` can derive "Show code".
   **Docs page.** The `autodocs` tag creates it. Say when to use a prop and its values in the JSDoc comment on the prop type in `core`, and set default values in both components; the table reads them from there. The comment also shows up in editors.
6. **Tests.** Follow the `write-e2e-test` skill.
7. **Look at it.** Open the stories in both Storybooks, in dark and light, at 320px and at desktop width. Done when you have seen every story, not only the default one.
8. **Verify.** Type checks, lint and the e2e tests of this component pass for `svelte` and `vue`. Update the component table in `docs/plan.md` if you added, renamed or moved one.

For a change to an existing prop, slot or class, say in the pull request which websites use it.
