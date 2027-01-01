# @despokd/kd-design-system-vue

Vue 3 components of the KD design system. Alpha: names and looks can still change.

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

[Components](https://components.kdomaratius.de) · [Source and documentation](https://github.com/despokd/kd-design-system)
