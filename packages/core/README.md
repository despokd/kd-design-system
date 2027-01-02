# @despokd/kd-design-system

Web components, CSS, tokens and fonts of the KD design system. It follows semantic versioning.

```js
import "@despokd/kd-design-system/base.css";
import "@despokd/kd-design-system/button";
```

```html
<kd-button variant="secondary">Copy code</kd-button>
```

`import "@despokd/kd-design-system"` registers all components. Without a build step, load `dist/kd.css` and `dist/kd.js`.

A page with ThemeSwitch runs `dist/theme-init.js` in its `<head>`, inline or as a blocking script. Without it, the choice is lost when the page is loaded again.

Svelte and Vue sites use their own package, [Svelte](https://www.npmjs.com/package/@despokd/kd-design-system-svelte) or [Vue](https://www.npmjs.com/package/@despokd/kd-design-system-vue), and load `base.css`, `reset.css`, `fonts.css` and `print.css` from this one.

[Components](https://components.kdomaratius.de) · [Source and documentation](https://github.com/despokd/kd-design-system)
