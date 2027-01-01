# A11y Verification Report

Follows the template of [A11Y.md](https://raw.githubusercontent.com/fecarrico/A11Y.md/main/docs/en/A11Y.md). `[x]` verified, `[!]` failed, `[~]` partly verified, `[ ]` not verified.

## Validation Context

- **Feature/Epic:** Button for Svelte and Vue, and its stories
- **Test Date:** 01/01/2027
- **Covers interface as of:** 1.0.0-alpha.0, first implementation of Button
- **Standard version:** 2.5.0
- **Compliance Status:** ⚠️ CONDITIONAL (screen reader, voice control and independent verification are open)
- **Verification Independence:** self-reported, by the coding agent that wrote the component
- **Static gate (`verify-a11y.py`):** PASS (0 errors, 1 warning: verification is self-reported) — run on: 2027-01-01, over the versioned files

## 1. Technical Verification

- [x] **Axe-Core:** no findings of any severity, in all 9 stories of both Storybooks, each in dark and light, through Storybook's `addon-a11y`. Includes `label-content-name-mismatch`. Command: `npm run test:a11y`.
- [x] **HTML Semantics:** `button`, or `a` when `href` is set. No ARIA roles.
- **Heading Hierarchy:** N/A, Button renders no heading.

## 2. Tab Order and Focus Management

- [x] **Focus Indicator:** 3px outline with 3px offset, asserted in `e2e/button.spec.ts`. Its contrast is in section 4.
- [x] **Logical Navigation:** DOM order equals visual order, no `tabindex`. `Tab` reaches the button and skips a disabled one, asserted in `e2e/button.spec.ts`.
- **Captured Focus:** N/A, no overlay.

## 3. Behavior and Task Return

- [ ] **Screen Reader Test:** not verified, because the agent has no screen reader. The maintainer has to run it before the first npm release.
  - Pair(s) used: none yet
  - Scenarios to run (`guide-buttons`, `guide-links`): each button is announced with its name and "button", the story "As Link" with its name and "link"; double-tap runs the action on a phone.
- [~] **Voice Control:** names compared with visible labels by reading and by axe. Not tried with a voice control tool, because the agent has none; the maintainer has to run it.
- [~] **Interactive states inventoried:** default, focus, disabled and link were **navigated** in tests; hover and pressed were **code-read** and their contrast computed. `guide-buttons` keyboard scenarios passed: focus with a visible ring, Enter and Space run the action.
- **Status Change:** N/A, Button announces nothing itself.
- **Form Filling:** N/A, no fields.

## 4. Visual Perception and Comprehension

- [x] **Text & UI Contrast:** computed with the WCAG formula from the values in `packages/core/css/theme/tokens.css`.

  | Pair | Foreground | Background | Ratio | Floor | Result |
  | :--- | :--- | :--- | ---: | ---: | :--- |
  | Body text, dark | #f6f3ec | #050505 | 18.39:1 | 4.5:1 | ✅ |
  | Muted text, disabled label, dark | #cfc8ba | #050505 | 12.25:1 | 4.5:1 | ✅ |
  | Primary label, dark | #050505 | #ff8a1f | 8.64:1 | 4.5:1 | ✅ |
  | Primary hover label, dark | #050505 | #f6f3ec | 18.39:1 | 4.5:1 | ✅ |
  | Pressed label, dark | #050505 | #ff9a3c | 9.65:1 | 4.5:1 | ✅ |
  | Secondary and quiet label, dark | #ff9a3c | #050505 | 9.65:1 | 4.5:1 | ✅ |
  | Quiet hover label, dark | #f6f3ec | #1d1206 | 16.60:1 | 4.5:1 | ✅ |
  | Danger label and border, dark | #ff5a4d | #050505 | 6.62:1 | 4.5:1 | ✅ |
  | Danger hover label, dark | #050505 | #ff3b2f | 5.74:1 | 4.5:1 | ✅ |
  | Danger pressed label, dark | #050505 | #ff5a4d | 6.62:1 | 4.5:1 | ✅ |
  | Primary and secondary border, dark | #ff8a1f | #050505 | 8.64:1 | 3:1 | ✅ |
  | Focus ring, dark | #6fe39a | #050505 | 12.74:1 | 3:1 | ✅ |
  | Body text, light | #050505 | #f6f3ec | 18.39:1 | 4.5:1 | ✅ |
  | Muted text, disabled label, light | #4b4639 | #f6f3ec | 8.48:1 | 4.5:1 | ✅ |
  | Primary label, light | #ffffff | #b84a00 | 5.23:1 | 4.5:1 | ✅ |
  | Primary hover label, light | #f6f3ec | #050505 | 18.39:1 | 4.5:1 | ✅ |
  | Pressed label, light | #ffffff | #9c3f00 | 6.72:1 | 4.5:1 | ✅ |
  | Secondary and quiet label, light | #9c3f00 | #f6f3ec | 6.06:1 | 4.5:1 | ✅ |
  | Quiet hover label, light | #050505 | #e2dccb | 14.88:1 | 4.5:1 | ✅ |
  | Danger label and border, light | #b01a0c | #f6f3ec | 6.32:1 | 4.5:1 | ✅ |
  | Danger hover label, light | #ffffff | #c4200f | 5.90:1 | 4.5:1 | ✅ |
  | Danger pressed label, light | #ffffff | #b01a0c | 7.00:1 | 4.5:1 | ✅ |
  | Primary and secondary border, light | #b84a00 | #f6f3ec | 4.72:1 | 3:1 | ✅ |
  | Focus ring, light | #14663a | #f6f3ec | 6.33:1 | 3:1 | ✅ |

- [x] **Redundancy:** the danger variant adds stripes, and its label names the action. The disabled state adds a dashed border.
- [~] **Scale / Zoom:** no sideways scrolling at 320 CSS px for the long label, asserted in the e2e tests. Text resized to 200% without page zoom was not tried; sizes use `rem` and `min-height`.

## 5. Time-Based Media and Motion

N/A, no time-based media and no motion.

## 6. Cognitive Load and Flow

- [x] **Text spacing:** the long label is not clipped at line height 1.5, letters 0.12em and words 0.16em, asserted in `e2e/button.spec.ts`.
- The other points are N/A: no multi-step flow, authentication or time limit.

## Assessment Notes

- **Danger variant:** axe reports its label contrast as "needs review" because of the striped background. The stripes end 28px from the edge and the label starts at 44px, so the label sits on the plain surface; the computed pair is in section 4.
- **Storybook itself** (sidebar, toolbar, table of props) is third-party software and was not assessed. On a 320px screen its table of props scrolls sideways.
- **Disabled buttons** cannot receive focus. A site that needs to explain why an action is unavailable should show that text next to the button.
- No exceptions and no decisions between equal alternatives were needed, so `EXCEPTIONS.md` and `A11Y-DECISIONS.md` do not exist yet.
