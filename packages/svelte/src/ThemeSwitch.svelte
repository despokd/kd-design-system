<script lang="ts">
  import {
    onThemeChange,
    setTheme,
    themeLabels,
    themeOptions,
    type Theme,
    type ThemeSwitchProps,
  } from "@despokd/kd-design-system/shared";
  import { onMount } from "svelte";
  import type { HTMLAttributes } from "svelte/elements";
  import Switch from "./Switch.svelte";

  type Props = ThemeSwitchProps &
    Omit<HTMLAttributes<HTMLElement>, keyof ThemeSwitchProps>;

  let { label = "Theme", labels = themeLabels, ...rest }: Props = $props();

  let theme = $state<Theme>("system");

  onMount(() => onThemeChange((next) => (theme = next)));
</script>

<Switch
  {...rest}
  {label}
  options={themeOptions(labels)}
  bind:value={() => theme, (next) => setTheme(next as Theme)}
/>
