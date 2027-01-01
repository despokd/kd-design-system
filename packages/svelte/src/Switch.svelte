<script lang="ts">
  import "@despokd/kd-design-system/css/switch.css";
  import {
    switchClass,
    type SwitchProps,
  } from "@despokd/kd-design-system/shared";
  import type { HTMLAttributes } from "svelte/elements";

  type Props = SwitchProps &
    Omit<HTMLAttributes<HTMLElement>, keyof SwitchProps> & {
      /** The selected option. */
      value?: string;
    };

  let {
    label,
    options,
    value = $bindable(),
    variant = "inline",
    minimal = false,
    class: className,
    ...rest
  }: Props = $props();

  const name = $props.id();
  const classes = $derived([switchClass({ variant, minimal }), className]);
</script>

{#if variant === "dropdown"}
  <label {...rest} class={classes}>
    <span class="kd-switch__label">{label}</span>
    <span class="kd-switch__field">
      <select
        class="kd-switch__select"
        onchange={(event) => (value = event.currentTarget.value)}
      >
        {#each options as option (option.value)}
          <option
            value={option.value}
            lang={option.lang}
            selected={option.value === value}
          >
            {option.label}
          </option>
        {/each}
      </select>
    </span>
  </label>
{:else}
  <fieldset {...rest} class={classes}>
    <legend class="kd-switch__label">{label}</legend>
    <div class="kd-switch__options">
      {#each options as option (option.value)}
        <label class="kd-switch__option" lang={option.lang}>
          <input
            type="radio"
            {name}
            value={option.value}
            checked={option.value === value}
            onchange={() => (value = option.value)}
          />
          <span>{option.label}</span>
        </label>
      {/each}
    </div>
  </fieldset>
{/if}
