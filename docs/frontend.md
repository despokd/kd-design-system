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
- Only tokens and page defaults go into `base.css`, because every site loads it.
- Prefer the state the markup already has (`[aria-pressed=true]`, `:disabled`, `[open]`) over an `is-` class.
- Components fill their container and set no outer margin. Grid and the page decide the position.

## Accessibility

The A11Y.md file linked in `AGENTS.md` comes first, at its default profile Standard (AA). The rules here add what KD decides beyond it.

- Start from the native element: `button`, `a`, `dialog`, `details`, `input`. Add ARIA only for what it cannot express.
- Controls are at least 44px high (`--kd-control`) and show a clear focus ring.
- A word always accompanies a status colour.
- Every field has a visible label. An icon-only button requires a `label` prop.
- Buttons name verb and object: "Copy code".
- Repeated actions name their target: "Delete entry 3", not "Delete".
- After removing an item, focus moves to a defined place. A closed dialog returns focus to its trigger.
- Contrast is computed for dark and light, never estimated.
- Font sizes use `rem`, and text containers use `min-height`, so text can grow to 200%.
- Styles without motion are the default. Motion is added inside `@media (prefers-reduced-motion: no-preference)`.

## Component API

- Prop types live in `core` and are imported by all packages. Variants are string unions: `variant="primary" | "secondary" | "quiet" | "danger"`.
- Unknown attributes pass through to the main element, `class` is merged.
- Content goes into slots with neutral names: `media`, `title`, `meta`, `actions`, `leading`.
- Texts such as "Close" are props with an English default, so sites can translate them.

| | Svelte 5 | Vue 3.5 | Elements |
| --- | --- | --- | --- |
| Props | `$props()` with a type | `defineProps<T>()` | attributes for strings and flags, properties for everything else |
| Slots | snippets, `{@render actions?.()}` | `<slot name="actions" />`, typed with `defineSlots` | children with `slot="actions"`, moved once |
| Two-way value | `$bindable()` as `value`, `checked`, `open` | `defineModel()` with the same name | property with the same name plus `input` or `change` event |
| Events | callback props: `onclose` | `defineEmits`: `close` | bubbling DOM event `close` |
| Browser code | `onMount` or `$effect` | `onMounted` | `connectedCallback`, cleaned up in `disconnectedCallback` |
| Unique ids | `$props.id()` | `useId()` | counter in `core` |

Use runes only in Svelte and `<script setup lang="ts">` only in Vue. Elements render into the light DOM, tolerate being moved and reconnected, and import without a DOM.
