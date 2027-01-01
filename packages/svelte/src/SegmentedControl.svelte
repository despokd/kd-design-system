<script lang="ts">
  import "@despokd/kd-design-system/css/segmented-control.css";
  import {
    segmentedControlClass,
    type SegmentedControlProps,
  } from "@despokd/kd-design-system/shared";
  import type { HTMLFieldsetAttributes } from "svelte/elements";

  type Props = SegmentedControlProps &
    Omit<HTMLFieldsetAttributes, keyof SegmentedControlProps> & {
      /** The selected option. */
      value?: string;
    };

  let {
    label,
    options,
    value = $bindable(),
    minimal = false,
    class: className,
    ...rest
  }: Props = $props();

  const name = $props.id();
</script>

<fieldset {...rest} class={[segmentedControlClass({ minimal }), className]}>
  <legend class="kd-segmented-control__label">{label}</legend>
  <div class="kd-segmented-control__options">
    {#each options as option (option.value)}
      <label
        class="kd-segmented-control__option"
        title={option.description}
        lang={option.lang}
      >
        <input
          type="radio"
          {name}
          value={option.value}
          checked={option.value === value}
          onchange={() => (value = option.value)}
        />
        <span>{option.label}</span>
        {#if option.description !== undefined}
          <span class="kd-segmented-control__description">
            {option.description}
          </span>
        {/if}
      </label>
    {/each}
  </div>
</fieldset>
