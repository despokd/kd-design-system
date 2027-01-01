# @despokd/kd-design-system-svelte

Svelte 5 components of the KD design system. It follows semantic versioning.

```svelte
<script>
  import "@despokd/kd-design-system/base.css";
  import { Button } from "@despokd/kd-design-system-svelte";
</script>

<Button>Send message</Button>
```

A page with ThemeSwitch runs `@despokd/kd-design-system/theme-init.js` in its `<head>`, inline or as a blocking script. Without it, the choice is lost when the page is loaded again.

[Components](https://components.kdomaratius.de) · [Source and documentation](https://github.com/despokd/kd-design-system)
