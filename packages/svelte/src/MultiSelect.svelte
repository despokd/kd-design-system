<script lang="ts">
  import "@despokd/kd-design-system/css/multi-select.css";
  import {
    dismissDisclosure,
    multiSelectEmptyLabel,
    multiSelectSummary,
    toggleOption,
    type MultiSelectProps,
  } from "@despokd/kd-design-system/shared";
  import type { HTMLFieldsetAttributes } from "svelte/elements";

  type Props = MultiSelectProps &
    Omit<HTMLFieldsetAttributes, keyof MultiSelectProps> & {
      /** The selected options. */
      value?: string[];
    };

  let {
    label,
    options,
    value = $bindable([]),
    emptyLabel = multiSelectEmptyLabel,
    name,
    class: className,
    ...rest
  }: Props = $props();

  let details: HTMLDetailsElement;
  $effect(() => dismissDisclosure(details));
</script>

<fieldset {...rest} class={["kd-multi-select", className]}>
  <legend class="kd-multi-select__label">{label}</legend>
  <details bind:this={details} class="kd-multi-select__field">
    <summary class="kd-multi-select__summary">
      <span>{multiSelectSummary(options, value, emptyLabel)}</span>
    </summary>
    <div class="kd-multi-select__list">
      {#each options as option (option.value)}
        <label class="kd-multi-select__option" lang={option.lang}>
          <input
            type="checkbox"
            {name}
            value={option.value}
            checked={value.includes(option.value)}
            onchange={(event) =>
              (value = toggleOption(
                value,
                option.value,
                event.currentTarget.checked,
              ))}
          />
          <span>{option.label}</span>
        </label>
      {/each}
    </div>
  </details>
</fieldset>
