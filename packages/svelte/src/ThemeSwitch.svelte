<script lang="ts">
  import "@despokd/kd-design-system/css/theme-switch.css";
  import {
    onThemeChange,
    setTheme,
    themeLabels,
    themes,
    themeSwitchClass,
    type Theme,
    type ThemeSwitchProps,
  } from "@despokd/kd-design-system/shared";
  import { onMount } from "svelte";
  import type { HTMLFieldsetAttributes } from "svelte/elements";

  type Props = ThemeSwitchProps &
    Omit<HTMLFieldsetAttributes, keyof ThemeSwitchProps>;

  let {
    label = "Theme",
    labels = themeLabels,
    minimal = false,
    class: className,
    ...rest
  }: Props = $props();

  const name = $props.id();
  let theme = $state<Theme>("system");

  onMount(() => onThemeChange((next) => (theme = next)));
</script>

<fieldset {...rest} class={[themeSwitchClass({ minimal }), className]}>
  <legend class="kd-theme-switch__label">{label}</legend>
  <div class="kd-theme-switch__options">
    {#each themes as option (option)}
      <label
        class="kd-theme-switch__option"
        title={minimal ? labels[option] : undefined}
      >
        <input
          type="radio"
          {name}
          value={option}
          checked={theme === option}
          onchange={() => setTheme(option)}
        />
        <span class="kd-theme-switch__text">{labels[option]}</span>
      </label>
    {/each}
  </div>
</fieldset>
