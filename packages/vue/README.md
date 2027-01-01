# @despokd/kd-design-system-vue

Vue 3 components of the KD design system. It follows semantic versioning.

```vue
<script setup>
import "@despokd/kd-design-system/base.css";
import { Button } from "@despokd/kd-design-system-vue";
</script>

<template>
  <Button>Send message</Button>
</template>
```

A site that prerenders with Vite needs `ssr: { noExternal: [/^@despokd\/kd-design-system/] }`.

A page with ThemeSwitch runs `@despokd/kd-design-system/theme-init.js` in its `<head>`, inline or as a blocking script. Without it, the choice is lost when the page is loaded again.

[Components](https://components.kdomaratius.de) · [Source and documentation](https://github.com/despokd/kd-design-system)
