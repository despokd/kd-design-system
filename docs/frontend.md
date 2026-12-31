# Frontend instructions

Until the tokens and CSS are imported (step 1 in `plan.md`), the visual source is the [KD artifact](https://claude.ai/artifact/BcFCdETCRzAsM8dcYPeSL5). After that, `packages/core/css` is.

## Design

The look is a control room: black ground, orange light, large condensed titles. Inspired by Neon Genesis Evangelion, using none of its logos, characters or images.

- `signal` (orange) marks controls. `go` (green) means done or fact, `stop` (red) means error. A word always accompanies a status colour.
- Orange text uses `signal-text`; orange surfaces use `signal` with text in `on-fill`.
- One loud element per view: a counter, a hexagon field or a panel with a filled head. Everything else is text and hairlines.
- Corners are square; hexagons, arrows and slanted plates come from `clip-path`. Surfaces are flat: hard-edged stripes are fine, shadows and soft gradients are not.
- States switch instantly, like a lamp. Only a counter or loader moves by itself, and it stands still under `prefers-reduced-motion`.
- Icons are own line icons on a 20px grid. Services such as GitHub are written as words.
- Buttons name verb and object: "Code kopieren".
- Japanese text is decoration: `aria-hidden="true"`, with the meaning in German next to it.

## CSS

- All styling lives in `packages/core/css`, one file per component, as `kd-<component>`, `kd-<component>__<part>`, `kd-<component>--<variant>`. Framework components have no `<style>` block.
- Colours and spacing come from tokens. A new colour is a new token with a dark and a light value.
- Themes switch through `data-theme` on `html`; components contain no theme-specific rules.
- Prefer the state the markup already has (`[aria-pressed=true]`, `:disabled`, `[open]`) over an `is-` class.
- Components fill their container and set no outer margin. Grid and the page decide the position.

## Accessibility

- Start from the native element: `button`, `a`, `dialog`, `details`, `input`. Add ARIA only for what it cannot express.
- Controls are at least 44px high (`--control`); the focus ring is 3px `go`.
- Every field has a visible label. An icon-only button requires a `label` prop.
- Repeated actions name their target: "Eintrag 3 löschen", not "Löschen".
- After removing an item, focus moves to a defined place. A closed dialog returns focus to its trigger.
- Text contrast is at least 4.5:1 in both themes.

## Component API

- Prop types live in `core` and are imported by both packages. Variants are string unions: `variant="line"`.
- Unknown attributes pass through to the main element, `class` is merged.
- Content goes into slots with neutral names: `media`, `title`, `meta`, `actions`, `leading`.
- Texts such as "Schließen" are props with a German default, so sites can translate them.

| | Svelte 5 | Vue 3.5 |
| --- | --- | --- |
| Props | `$props()` with a type | `defineProps<T>()` |
| Slots | snippets, `{@render actions?.()}` | `<slot name="actions" />`, typed with `defineSlots` |
| Two-way value | `$bindable()` as `value`, `checked`, `open` | `defineModel()` with the same name |
| Events | callback props: `onclose` | `defineEmits`: `close` |
| Browser code | `onMount` or `$effect` | `onMounted` |
| Unique ids | `$props.id()` | `useId()` |

Use runes only in Svelte and `<script setup lang="ts">` only in Vue.
