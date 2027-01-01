# Plan: theme switch for all websites

**Status:** agreed, including one choice per website. `theme.ts`, `theme-init.js` and `ThemeSwitch` are built. No website uses them yet.

Every website gets the same switch with three choices: **System**, **Dark**, **Light**. System is the default and follows the device. The switch is a package component, because all websites need it.

## Parts

| Part | Package | Job |
| --- | --- | --- |
| `css/theme/tokens.css` | core | done: `light-dark()` colours, `data-theme` on `html` forces one theme |
| `theme.ts` | core | done: `getTheme()`, `setTheme()`, `onThemeChange()` |
| `theme-init.js` | core | done: tiny classic script for the `head`, sets the stored theme before the first paint |
| `ThemeSwitch` | core, svelte, vue | done: the visible control |

## Behaviour

- **State:** `data-theme="dark"` or `"light"` on `html`. System removes the attribute, and `color-scheme: light dark` takes over. Without JavaScript the page therefore follows the device.
- **Storage:** `localStorage`, key `kd-theme`, only for Dark and Light. Choosing System deletes the key. If storage is blocked or holds an unknown value, the page uses System and the switch still works until the page is closed.
- **Several tabs:** a `storage` listener keeps open tabs of one website in step.
- **No flash:** prerendered HTML cannot know the choice. `theme-init.js` runs in the `head` before the stylesheets, inline or as a blocking file. Both known Content-Security-Policies allow either.
- **Browser bar:** a site has two `<meta name="theme-color">` tags, one with `media="(prefers-color-scheme: light)"` and one for dark. `setTheme()` switches between them. A single tag without `media` is left alone.
- **Printing** is always light.
- **Other libraries:** `onThemeChange()` reports the choice and the resulting theme, so a site can pass it on to Carbon or Vuetify while it still uses them.

## Component

```svelte
<ThemeSwitch />
<ThemeSwitch label="Farbschema" labels={{ system: "System", dark: "Dunkel", light: "Hell" }} />
```

- It is a Switch with the three themes as options, so both look and work the same.
- By default three native radio buttons in a `fieldset` with a `legend`, drawn as one row of segments. This gives arrow keys, one tab stop and the announcement "Dark, 2 of 3" without ARIA.
- All three words are visible in the default variant. An icon that toggles cannot show System, and does not say whether it names the state or the action.
- `variant="dropdown"` shows only the current choice as a word and lists the others on demand, for a small header such as linky's. It is a native `select`, so the keyboard, phones and screen readers know it. Browsers that support `appearance: base-select` draw the list in the look of the theme.
- `minimal` hides the label and the frame, in both variants. The label stays for screen readers.
- The selected option differs by more than colour, and stays visible in forced-colors mode. Each option is at least 44px high.
- It renders with System selected on the server and reads the stored choice on mount. It is hidden where scripting is off: `@media (scripting: none)`.
- `label` and `labels` are props with English defaults, like all texts.
- Place it where every page has it: in the header, the footer or a floating bar. AppHeader has the slot `actions` for it.

## Websites

| Website | Today | Change |
| --- | --- | --- |
| kdomaratius.de | Carbon with `theme="system"`, follows the device, no switch | Add init script and switch. Until Carbon is gone, set its `theme` attribute to `system`, `g100` or `white` in `onThemeChange()`. `Snippet.svelte` asks `prefers-color-scheme` and has to use tokens. The manifest stays dark, it cannot switch. |
| gather-games | Carbon with `theme="system"`, no switch | Same bridge. Embedded games keep their own colours. |
| linky | Flowbite button for dark and light, stored as `THEME_PREFERENCE_KEY`. There is no way back to the device setting. | Replace the button. Take over a stored choice once, then delete the old key. Point Tailwind's `dark` variant at `data-theme` and at the device setting for System. |
| contact-reader | Vuetify with `defaultTheme: "system"`, no switch | Pass the choice to Vuetify's theme until it is replaced. |
| tequilian.de | The floating bar has fixed dark colours on every page. Imprint and privacy follow the device. The start page and the archived designs have one fixed look each. | The switch goes into the floating bar, next to the languages. Details below. |

Websites that are not on KD yet load only `base.css` and the switch. `base.css` sets variables and styles nothing outside `.kd`. To match its own colours, a site overrides the `--kd-*` variables on the element around the switch.

### tequilian.de

- The bar appears on every page, so the switch does too. The bar itself gets a light version and changes with the choice. Without that, pressing the switch on a page with a fixed look would show no effect.
- Imprint and privacy change completely. `base.scss` moves from `prefers-color-scheme` to `light-dark()`.
- The archived designs under `/design/` are rebuilt from old screenshots and keep their look.
- The start page stays dark only. There the switch changes the bar and nothing else.
- The bar is KD's FloatingBar with a ThemeSwitch as `variant="dropdown" minimal`, so it takes the theme of the rest.
- The bar becomes one row taller on phones, so `--bar-space` grows with it.

Code that asks `prefers-color-scheme` ignores the switch. Each integration therefore searches for it in CSS, scripts and `<picture>`.

## One choice per website

`localStorage` belongs to one address, so a choice on kdomaratius.de does not carry over to linky. A cookie for `.kdomaratius.de` could share it between the four subdomain sites, but not with tequilian.de, and it would be sent with every request to every subdomain, including the services behind them. The plan is one choice per website. Storage sits behind `getTheme()` and `setTheme()`, so this can change later without touching the websites.

Websites with a privacy page mention the stored setting there.

## Tests

- **e2e, all packages:** each choice changes `data-theme`; the choice survives a reload; System follows an emulated device change; arrow keys work; blocked storage does not break the page; a second tab follows.
- **No flash:** with a stored theme that differs from the device, the first paint already has the right background.
- **Accessibility:** the stories run through `addon-a11y` in both themes. Forced colors and a screen reader are checked by a person.

## Steps

1. Done: `theme.ts`, `theme-init.js` and `ThemeSwitch` with stories, docs page and tests.
2. First version on npm.
3. linky first: it already has a switch, so the exchange is small and shows whether the plan holds.
4. kdomaratius.de, gather-games and contact-reader, one pull request each. They need only the switch and the bridge, not the full move to KD.
5. tequilian.de: floating bar, imprint and privacy.
