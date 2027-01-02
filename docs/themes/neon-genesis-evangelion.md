# Theme of 1.x: Neon Genesis Evangelion

Valid for major version 1. A new major version brings its own file and may contradict everything here.

The look is a control room: black surface, orange light, large condensed titles. It is inspired by the anime series and uses none of its logos, characters or images. Each website credits the series with the `Mention` component.

Until the tokens and CSS are imported (step 1 in `../plan.md`), the visual source is the [KD artifact](https://claude.ai/artifact/BcFCdETCRzAsM8dcYPeSL5), which still uses the old token names. After that, `packages/core/css/theme` is.

- `accent` is orange and marks controls. `success` is green and means done or fact, `danger` is red and means error, `info` is the light blue of the terminals and only points something out. It follows the "bright blue" that the [Magi theme](https://github.com/lotap/magi-theme) took from the screens of the series; the light theme uses a darker tone of it.
- Orange text uses `accent-text`; orange surfaces use `accent` with text in `on-accent`.
- Dark is the primary version, light is equal in function.
- One loud element per view: a counter, a hexagon field or a panel with a filled head. Everything else is text and hairlines.
- Corners are square; hexagons, arrows and slanted plates come from `clip-path`. Surfaces are flat: hard-edged stripes are fine, shadows and soft gradients are not.
- States switch instantly, like a lamp. Only a counter or loader moves by itself.
- Titles: Noto Serif, weight 900, condensed and stretched vertically. The stretch is built into the font file `KD Title` (latin only), because a CSS transform would not let titles wrap. Interface: IBM Plex Sans Condensed. Code: IBM Plex Mono.
- Three values of the artifact change on import to meet A11Y.md: line height of running text from 1.45 to at least 1.5, spacing after paragraphs from 1em to 2em, and the gap between neighbouring buttons from 6px to 8px.
- Icons are own line icons on a 20px grid. Services such as GitHub are written as words.
- Japanese text is decoration. The theme adds it, hidden from screen readers. `--kd-font-sign` is the font for it: IBM Plex Sans JP Bold, as a subset with the characters listed in `fonts.css`.
- ErrorPage shows a wall of alarm cells in which the cells of the code are out. It is an own drawing, like everything here.
