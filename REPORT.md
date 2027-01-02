# A11y Verification Report

Follows the template of [A11Y.md](https://raw.githubusercontent.com/fecarrico/A11Y.md/main/docs/en/A11Y.md). `[x]` verified, `[!]` failed, `[~]` partly verified, `[ ]` not verified.

## Validation Context

- **Feature/Epic:** ActionMenu, Alert, AppHeader, Article, Avatar, Breadcrumb, Button, Counter, DateField, EmbedFrame, EmptyState, ErrorPage, FieldGroup, FilterGroup, FloatingBar, Footer, IconButton, Link, LinkHub, Loading, Mention, Modal, MultiSelect, Panel, Row, SearchResults, Switch, Tag, TextField, ThemeSwitch, Tile, Title and Toast as web components, for Svelte and for Vue, and their stories, including the recipes LinkPage, GameTile, ContactRow and FormDialog
- **Test Date:** 02/01/2027
- **Covers interface as of:** 1.4.0, which adds Breadcrumb, Counter, EmptyState, ErrorPage, FilterGroup, Mention, Panel, links as options of Switch, `plain` for Link, the size `section` for Title, colours for code, `reset.css` and `print.css` to 1.3.0
- **Standard version:** 2.5.0
- **Compliance Status:** ⚠️ CONDITIONAL (screen reader, voice control and independent verification are open)
- **Verification Independence:** self-reported, by the coding agent that wrote the components
- **Static gate (`verify-a11y.py`):** PASS (0 errors, 30 warnings) on 2027-01-02, for 1.4.0. Most warnings come from Storybook's own built files. Those in KD's source: `outline: none` in `reset.css`, only on `main`, which is a target and not a control, and in MultiSelect; and the options of SearchResults, which are in another file than its list. It was not run for 1.3.0

## 1. Technical Verification

- [x] **Axe-Core:** no findings of any severity, in all 116 stories of all three Storybooks, each in dark and light, through Storybook's `addon-a11y`. Includes `label-content-name-mismatch`. Command: `npm run test:a11y`. The start page had no findings either, in dark and light at 900px and in dark at 360px; that was checked before 1.4.0, which adds `reset.css` to it.
- [x] **HTML Semantics:** Button is a `button`, or `a` when `href` is set. Switch is a `fieldset` with a `legend` and radio buttons, or with `variant="dropdown"` a `select` inside its `label`. ThemeSwitch is a Switch with three options. LinkHub is a `ul` of links; its lines, board and numbers are hidden from assistive technology, asserted in `e2e/link-hub.spec.ts`. Alert is plain text, and with `announce` a `status`, or an `alert` when critical, asserted in `e2e/alert.spec.ts`. A visually hidden word names the variant in the language of the page; the Japanese sign has an empty text alternative. Link and the links of Footer are `a`, the latter in a `ul`. AppHeader is a `header`, Footer a `footer`, FloatingBar a plain `div` whose landmarks come from the site, Title an `h1` to `h6`. Tile is a `div` with a heading whose level is a prop. Loading is a `status` with its label; its cells are hidden. EmbedFrame is an `iframe` with a `title`, and a `status` that says when it has loaded. SearchResults is an `input` with the role `combobox` and a `listbox`, following the WAI-ARIA pattern with `aria-activedescendant`; the number of results is a `status`, asserted in `e2e/search-results.spec.ts`. Otherwise ARIA is used in one place: `role="img"` with a name for an Avatar made of initials. Landmarks, lists and names are asserted in `e2e/link-page.spec.ts`. Breadcrumb is a `nav` with an `ol`, and its last entry has `aria-current="page"`, asserted in `e2e/breadcrumb.spec.ts`. FilterGroup is a `fieldset` with radio buttons, whose names hold the label, the number and its unit, asserted in `e2e/filter-group.spec.ts`. A Switch whose options are links is a named `group` of `a`, and the chosen one has `aria-current`, asserted in `e2e/switch.spec.ts`. The digits of Counter are hidden, and the number is there as text, asserted in `e2e/patterns.spec.ts`. ErrorPage is text with an `h1`; its graphic comes from CSS and only decorates, because the code and the heading say the same. EmptyState has a heading whose level is a prop. Mention marks the name of the series as English.
- [x] **Heading Hierarchy:** the level of Title is a prop, independent of its size. LinkPage has one `h1` and skips no level.

## 2. Tab Order and Focus Management

- [x] **Focus Indicator:** 3px outline with 3px offset, asserted in the e2e tests of Button, Link, Switch and ThemeSwitch, and the same rule in AppHeader, Article and LinkHub. Its contrast is in section 4.
- [x] **Logical Navigation:** DOM order equals visual order, no `tabindex`. `Tab` reaches the button and skips a disabled one. ThemeSwitch is one tab stop that starts at the selected option, and arrow keys move within it. The dropdown opens with Space, arrow keys and Enter choose, and the focus stays on it. All asserted in the e2e tests. The skip link of AppHeader comes first, is visible only while focused and moves the focus to `main`, asserted in `e2e/link-page.spec.ts`.
- [x] **Captured Focus:** Modal is a native `dialog` opened with `showModal()`: the focus goes inside, the page behind cannot be reached, and Escape, the close button, a press beside the dialog and its actions give the focus back to the button that opened it, asserted in `e2e/modal.spec.ts`. MultiSelect and ActionMenu are `details` and capture nothing; Escape closes them and returns to their `summary`, and leaving them closes them. Inside a dialog, Escape closes the open list first, asserted in `e2e/contact-recipes.spec.ts`. Toast never takes the focus.

- [x] **Focus not obscured:** FloatingBar covers the end of the window. The site keeps its height free with `scroll-padding-bottom`, as the JSDoc comment asks. Below 320px window height, such as at 400% zoom, the bar stands in the page instead, asserted in `e2e/floating-bar.spec.ts`.

- [x] **Keyboard in SearchResults:** typing opens the list, arrow keys move through it while the focus stays in the field, Enter chooses, Escape closes the list and then empties the field, `Tab` closes it. Asserted in `e2e/search-results.spec.ts`.

## 3. Behavior and Task Return

- [ ] **Screen Reader Test:** not verified, because the agent has no screen reader. The maintainer has to run it; it is still open for every version so far.
  - Pair(s) used: none yet
  - Scenarios to run (`guide-buttons`, `guide-links`): each button is announced with its name and "button", the story "As Link" with its name and "link"; double-tap runs the action on a phone.
  - Scenarios to run (`guide-form-controls`): ThemeSwitch is announced as the group "Theme" with "Dark, radio button, selected, 2 of 3"; arrow keys and double-tap change the theme, and the new option is announced.
  - Scenarios to run (recipe FormDialog): opening announces "dialog" and its heading; each field is announced with its group, label, hint and error; the lists are announced as expanded or collapsed; a Toast is announced once without moving the focus.
  - Scenarios to run (recipe LinkPage): headings, landmarks and the two lists are announced; "Source code" is announced with "opens in a new tab"; the portrait next to the name is silent; each link of LinkHub is announced with its label and address, without a number; the dropdowns in the header are announced as "Language, English" and "Theme, System" with their role, and the new choice is announced.
  - Scenarios to run (`guide-navigation`, 1.4.0): Breadcrumb is announced as the navigation "Breadcrumb" with a list, its last entry as "current page"; FilterGroup announces "CSS 9 entries, radio button, 2 of 5"; Counter is read as one number with its label.
  - Scenarios to run (`guide-autocomplete`, `guide-loading-skeleton`): the field of SearchResults is announced with its label, "combobox" and "collapsed"; while typing, the number of results is announced; arrow keys announce each result with its position; on a phone, swiping reaches the results and double-tap chooses one. EmbedFrame announces "Loading" once and "Loaded" once.
- [~] **Voice Control:** names compared with visible labels by reading and by axe. Not tried with a voice control tool, because the agent has none; the maintainer has to run it.
- [~] **Interactive states inventoried:** default, focus, disabled and link were **navigated** in tests; hover and pressed were **code-read** and their contrast computed. `guide-navigation` keyboard scenarios for LinkPage passed: `Tab` shows the skip link first, and after `Enter` the next `Tab` lands in the content; there is no menu and no route change to test. `guide-forms`: every field has a visible label, and errors are text next to the field, asserted in `e2e/text-field.spec.ts` and `e2e/date-field.spec.ts`. `guide-modals` and `guide-toasts-notifications` keyboard scenarios passed; asking before unsaved input is lost is up to the site, and Modal lets it refuse to close. `guide-buttons` keyboard scenarios passed: focus with a visible ring, Enter and Space run the action.
- **Status Change:** the radio buttons and the `select` of Switch announce their own state. Alert becomes a live region with `announce`; a site has to add it to the page when the message appears, or change its text.
- **Form Filling:** TextField ties its hint and its error to the field and marks it with `aria-invalid`; the message is a polite live region. DateField is a `fieldset` of three fields, which reports a wrong date once the group is left, not while someone types. MultiSelect is a `fieldset` with checkboxes inside a `details`, and its `summary` lists what is selected. FieldGroup is a `fieldset` with a `legend`. ThemeSwitch takes effect at once and moves neither focus nor page. Its label names it; `minimal` hides that label visually. Nothing can be filled in wrongly.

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

  ThemeSwitch uses the same pairs: an unselected option is "Secondary", its hover "Quiet hover", the selected option "Primary". One pair is new, its border next to the hover surface: 7.80:1 dark, 3.82:1 light, floor 3:1 ✅.

  Switch is what ThemeSwitch is made of, so the pairs are the same; the chosen entry in the list of a dropdown is "Primary", the others "Secondary". LinkHub uses "Secondary" and "Muted text" for a link, and "Primary" for its number, a link in use and the board. Its lines only decorate, and the one in use is wider and in the colour of the "Primary border". Alert uses body text on the surface, or when critical on the danger surface (17.23:1 dark, 15.65:1 light). Its sign is at least 4.5:1 in every variant ✅: critical 6.20:1 dark, 5.38:1 light; warning is "Secondary"; info 10.33:1 dark, 6.52:1 light; success has the pair of the focus ring.

  The minimal Switch uses "Muted text" for its options, "Secondary" for the selected one and "Quiet hover"; the links of the minimal Footer use "Muted text".

  FloatingBar uses "Muted text" for its links, body text for the current one and the "Primary and secondary border".

  Link, Title, Footer and AppHeader use the pairs of body text, muted text, "Secondary", "Primary" and the focus ring. These are new:

  | Pair | Foreground | Background | Ratio | Floor | Result |
  | :--- | :--- | :--- | ---: | ---: | :--- |
  | Initials of Avatar, dark | #ff9a3c | #1d1206 | 8.71:1 | 4.5:1 | ✅ |
  | Skip link, dark | #050505 | #6fe39a | 12.74:1 | 4.5:1 | ✅ |
  | Code in Article, dark | #f6f3ec | #1d1206 | 16.60:1 | 4.5:1 | ✅ |
  | Initials of Avatar, light | #9c3f00 | #e2dccb | 4.91:1 | 4.5:1 | ✅ |
  | Skip link, light | #ffffff | #14663a | 7.02:1 | 4.5:1 | ✅ |
  | Code in Article, light | #050505 | #e2dccb | 14.88:1 | 4.5:1 | ✅ |

  Tag uses the pair of Avatar's initials, and "Primary" when strong; the chosen result in SearchResults is "Primary" too. The others are new:

  | Pair | Foreground | Background | Ratio | Floor | Result |
  | :--- | :--- | :--- | ---: | ---: | :--- |
  | Text of Tile, EmbedFrame and SearchResults, dark | #f6f3ec | #140b03 | 17.56:1 | 4.5:1 | ✅ |
  | Muted text on the same surface, dark | #cfc8ba | #140b03 | 11.70:1 | 4.5:1 | ✅ |
  | Title and secondary buttons of EmbedFrame, and buttons in a Tile, dark | #ff9a3c | #140b03 | 9.21:1 | 4.5:1 | ✅ |
  | Placeholder and description on hover, dark | #cfc8ba | #1d1206 | 11.06:1 | 4.5:1 | ✅ |
  | Border of EmbedFrame, SearchResults and a highlighted Tile, dark | #ff8a1f | #140b03 | 8.26:1 | 3:1 | ✅ |
  | Focus ring inside a Tile or EmbedFrame, dark | #6fe39a | #140b03 | 12.17:1 | 3:1 | ✅ |
  | Text of Tile, EmbedFrame and SearchResults, light | #050505 | #ece7da | 16.51:1 | 4.5:1 | ✅ |
  | Muted text on the same surface, light | #4b4639 | #ece7da | 7.61:1 | 4.5:1 | ✅ |
  | Title and secondary buttons of EmbedFrame, and buttons in a Tile, light | #9c3f00 | #ece7da | 5.44:1 | 4.5:1 | ✅ |
  | Placeholder and description on hover, light | #4b4639 | #e2dccb | 6.86:1 | 4.5:1 | ✅ |
  | Border of EmbedFrame, SearchResults and a highlighted Tile, light | #b84a00 | #ece7da | 4.23:1 | 3:1 | ✅ |
  | Focus ring inside a Tile or EmbedFrame, light | #14663a | #ece7da | 5.69:1 | 3:1 | ✅ |

  Components for forms, dialogs and lists: the head of Modal and ActionMenu's button use "Primary", IconButton uses "Secondary", its hover "Primary". Toast is body text with its colours swapped. The label of a field is "Secondary", an error "Danger label". New pairs:

  | Pair | Foreground | Background | Ratio | Floor | Result |
  | :--- | :--- | :--- | ---: | ---: | :--- |
  | Text in a field, dark | #f6f3ec | #140b03 | 17.56:1 | 4.5:1 | ✅ |
  | Placeholder, hovered field, dark | #cfc8ba | #1d1206 | 11.06:1 | 4.5:1 | ✅ |
  | Border of a hovered field, dark | #ff8a1f | #1d1206 | 7.80:1 | 3:1 | ✅ |
  | Border of an invalid field, dark | #ff5a4d | #140b03 | 6.32:1 | 3:1 | ✅ |
  | Meta in a hovered Row, dark | #cfc8ba | #140b03 | 11.70:1 | 4.5:1 | ✅ |
  | Link and icon in a hovered Row, dark | #ff9a3c | #140b03 | 9.21:1 | 4.5:1 | ✅ |
  | Text in a field, light | #050505 | #ece7da | 16.51:1 | 4.5:1 | ✅ |
  | Placeholder, hovered field, light | #4b4639 | #e2dccb | 6.86:1 | 4.5:1 | ✅ |
  | Border of a hovered field, light | #b84a00 | #e2dccb | 3.82:1 | 3:1 | ✅ |
  | Border of an invalid field, light | #b01a0c | #ece7da | 5.67:1 | 3:1 | ✅ |
  | Meta in a hovered Row, light | #4b4639 | #ece7da | 7.61:1 | 4.5:1 | ✅ |
  | Link and icon in a hovered Row, light | #9c3f00 | #ece7da | 5.44:1 | 4.5:1 | ✅ |

  Breadcrumb uses "Secondary" for links, body text for the current page, and the focus ring's colour for its arrows. The chosen option of FilterGroup has the pair of the skip link, the others "Secondary" with their number in body text. EmptyState uses "Danger label and border", Panel the "Primary border" or the focus ring's colour, Mention "Muted text", the code of ErrorPage "Secondary". New pairs:

  | Pair | Foreground | Background | Ratio | Floor | Result |
  | :--- | :--- | :--- | ---: | ---: | :--- |
  | Cells of ErrorPage, dark | #ff3b2f | #050505 | 5.74:1 | 3:1 | ✅ |
  | Lit next to unlit segment of Counter, dark | #6fe39a | #2b1705 | 10.70:1 | 3:1 | ✅ |
  | Code, keyword, dark | #ff9a3c | #1d1206 | 8.71:1 | 4.5:1 | ✅ |
  | Code, string, dark | #6fe39a | #1d1206 | 11.50:1 | 4.5:1 | ✅ |
  | Code, value, dark | #ffd75e | #1d1206 | 13.26:1 | 4.5:1 | ✅ |
  | Code, name, dark | #7fb8ff | #1d1206 | 8.94:1 | 4.5:1 | ✅ |
  | Code, comment, dark | #b0a690 | #1d1206 | 7.63:1 | 4.5:1 | ✅ |
  | Cells of ErrorPage, light | #c4200f | #f6f3ec | 5.32:1 | 3:1 | ✅ |
  | Lit next to unlit segment of Counter, light | #14663a | #ddd5c3 | 4.81:1 | 3:1 | ✅ |
  | Code, keyword, light | #9c3f00 | #e2dccb | 4.91:1 | 4.5:1 | ✅ |
  | Code, string, light | #14663a | #e2dccb | 5.13:1 | 4.5:1 | ✅ |
  | Code, value, light | #6b5200 | #e2dccb | 5.41:1 | 4.5:1 | ✅ |
  | Code, name, light | #1a559c | #e2dccb | 5.43:1 | 4.5:1 | ✅ |
  | Code, comment, light | #665d4a | #e2dccb | 4.75:1 | 4.5:1 | ✅ |

- [x] **Redundancy:** links are underlined, not only coloured. The link to the current page has a thicker line and `aria-current`, asserted in `e2e/link.spec.ts`. the selected option of ThemeSwitch also has a filled square where the others have an outline; seen in emulated forced colors. Every Switch has these squares, also in the list of a dropdown. What LinkHub shows on its board is the label of the link itself, so nothing is missing without a pointer or on a narrow screen. Alert has a different sign for each variant, and its message has to say what happened. The danger variant of Button adds stripes, and its label names the action. The disabled state adds a dashed border.
- [~] **Scale / Zoom:** no sideways scrolling at 320 CSS px for the long label, a long title, ThemeSwitch, Switch, Alert, LinkHub, FloatingBar, Tile, EmbedFrame, SearchResults and both pages of LinkPage, asserted in the e2e tests. Text resized to 200% without page zoom was not tried; sizes use `rem` and `min-height`.

## 5. Time-Based Media and Motion

Loading is the only motion. Its cells stand still, all lit, unless the system allows motion, asserted in `e2e/loading.spec.ts`. No time-based media. `reset.css` turns on smooth scrolling, only when the system allows motion.

## 6. Cognitive Load and Flow

- [x] **Text spacing:** the long label is not clipped at line height 1.5, letters 0.12em and words 0.16em, asserted in `e2e/button.spec.ts`.
- The other points are N/A: no multi-step flow, authentication or time limit.

## Assessment Notes

- **Time limit of Toast:** it closes after 6 seconds, or never with `duration={0}`, and waits while the pointer or the focus is on it. It is for messages nobody has to act on; one with an action needs `0`.
- **Tooltip of IconButton** is the `title` of the browser, which does not appear for keyboard users. They have the label only as the accessible name, so icons have to be well known.
- **Signs of Alert** are Japanese and only decorate. People who cannot read them see the colour and the message, so a site writes messages that are clear on their own. The signs need a font of the system.
- **Danger variant of Button:** axe reports its label contrast as "needs review" because of the striped background. The stripes end 28px from the edge and the label starts at 44px, so the label sits on the plain surface; the computed pair is in section 4.
- **Storybook itself** (sidebar, toolbar, table of props) is third-party software and was not assessed. On a 320px screen its table of props scrolls sideways.
- **Forced colors:** the arrow of a link that opens a new tab has its own rule. The emulation in headless Chromium did not replace the colours of the new components, so they still need a look on Windows with a contrast theme.
- **List of a dropdown:** Chromium draws it with the CSS of KD, other browsers show the list of the system. Only Chromium was tested.
- **Alternative text:** `alt` of Avatar is a required prop in Svelte and Vue. The web component cannot enforce it and treats a missing one as decorative.
- **Disabled buttons** cannot receive focus. A site that needs to explain why an action is unavailable should show that text next to the button.
- No exceptions and no decisions between equal alternatives were needed, so `EXCEPTIONS.md` and `A11Y-DECISIONS.md` do not exist yet.
