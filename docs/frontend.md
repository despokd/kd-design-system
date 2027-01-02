# Frontend instructions

These rules hold across major versions. The look of the current one is in `themes/neon-genesis-evangelion.md`.

## Structure and theme

- `packages/core/css/structure`: layout, sizing, states. Works with any theme.
- `packages/core/css/theme`: token values, fonts, borders, shapes, motion, decoration.
- Test for the right place: would a rounded, colourful, playful theme keep this line? Then it is structure, otherwise theme.
- Decoration comes from the theme's CSS. When a look needs extra markup, add a slot with a neutral name.
- Names describe purpose: `accent`, `danger`, `OptionGrid`. A name that mentions a colour, shape or the current inspiration belongs in the theme only.

## CSS

- All styling lives in `packages/core/css`, one file per component in each folder, as `kd-<component>`, `kd-<component>__<part>`, `kd-<component>--<variant>`. Framework components have no `<style>` block; each imports its built stylesheet, `@despokd/kd-design-system/css/<component>.css`.
- Colours, spacing and fonts come from tokens (`--kd-*`). A new colour is a new token with a dark and a light value.
- Dark and light switch through `data-theme` on `html`; component rules use tokens and never ask which one is active.
- Style only the component's own classes. To adapt a child, use its props or set a `--kd-*` variable. Selectors that reach into another component break CSS tree shaking and depend on load order.
- Exception: Article styles plain HTML from a CMS. Its selectors sit in `:where()`, so the class of any component inside wins.
- Only tokens and page defaults go into `base.css`, because every site loads it.
- Components work with and without `reset.css`, so each sets the `box-sizing` and margins it relies on. The Storybooks load it, as the websites do.
- On paper, controls and navigation disappear (`@media print` in `structure`). Browsers print no backgrounds: text in `on-accent` needs `print-color-adjust: exact` on its surface.
- Prefer the state the markup already has (`[aria-pressed=true]`, `:disabled`, `[open]`) over an `is-` class.
- Components fill their container and set no outer margin. Grid and the page decide the position.

## Accessibility

The A11Y.md file linked in `AGENTS.md` comes first, at its default profile Standard (AA). The rules here add what KD decides beyond it.

- Start from the native element: `button`, `a`, `dialog`, `details`, `input`. Add ARIA only for what it cannot express.
- Controls are at least 44px high (`--kd-control`) and show a clear focus ring.
- A word always accompanies a status colour.
- A drawing that belongs to the look is an SVG file in `css/theme/graphics`, used as a `mask`. No data URLs: the Content-Security-Policy of some sites blocks them.
- Every page has a skip link, one `h1`, and `<main id="main" tabindex="-1">`. AppHeader brings the link, the page brings the rest.
- Every field has a visible label. An icon-only button requires a `label` prop.
- Buttons name verb and object: "Copy code".
- Repeated actions name their target: "Delete entry 3", not "Delete".
- After removing an item, focus moves to a defined place. A closed dialog returns focus to its trigger.
- Contrast is computed for dark and light, never estimated.
- Font sizes use `rem`, and text containers use `min-height`, so text can grow to 200%.
- Styles without motion are the default. Motion is added inside `@media (prefers-reduced-motion: no-preference)`.

## Component API

- Prop types live in `core` and are imported by all packages. Variants are string unions: `variant="primary" | "secondary" | "quiet" | "danger"`.
- In Svelte and Vue, unknown attributes pass through to the main element, and `class` is merged.
- Content goes into slots with neutral names: `media`, `title`, `meta`, `actions`, `leading`.
- Texts such as "Close" are props with an English default, so sites can translate them.

| | Svelte 5 | Vue 3.5 |
| --- | --- | --- |
| Props | `$props()` with a type | `defineProps<T>()` |
| Slots | snippets, `{@render actions?.()}` | `<slot name="actions" />`, typed with `defineSlots` |
| Two-way value | `$bindable()` as `value`, `checked`, `open` | `defineModel()` with the same name |
| Events | callback props: `onclose` | `defineEmits`: `close` |
| Browser code | `onMount` or `$effect` | `onMounted` |
| Unique ids | `$props.id()` | `useId()` |

Use runes only in Svelte and `<script setup lang="ts">` only in Vue.

## Web components

`packages/core/src/elements` holds one file per component, built with `define()` from `define.ts`. The component is a tag, default values and a function that returns the markup.

- The markup is the same as in Svelte and Vue, rendered into the element's own children. There is no shadow root, so page CSS, labels and forms work as with plain HTML.
- Every prop is a property and an attribute with the same name. Objects such as `labels` are JSON in the attribute.
- Slots are children with a `slot` attribute; everything else is the default slot. Document both with `@slot` in the JSDoc comment.
- The element itself has `display: contents`. `class`, `id` and ARIA attributes set on it do not reach the inner button. For those, write the plain markup with KD's classes: `<button class="kd-button kd-button--quiet" aria-expanded="false">`.
- Import shared logic from a relative path. Svelte and Vue import it from `@despokd/kd-design-system/shared`, because the default entry registers all tags.
