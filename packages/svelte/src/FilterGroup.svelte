<script lang="ts">
  import "@despokd/kd-design-system/css/filter-group.css";
  import type { FilterGroupProps } from "@despokd/kd-design-system/shared";
  import type { HTMLFieldsetAttributes } from "svelte/elements";

  type Props = FilterGroupProps &
    Omit<HTMLFieldsetAttributes, keyof FilterGroupProps> & {
      /** The selected option. */
      value?: string;
    };

  let {
    label,
    options,
    unit,
    value = $bindable(),
    class: className,
    ...rest
  }: Props = $props();

  const name = $props.id();
</script>

<fieldset {...rest} class={["kd-filter-group", className]}>
  <legend class="kd-filter-group__legend">{label}</legend>
  <div class="kd-filter-group__options">
    {#each options as option (option.value)}
      <label class="kd-filter-group__option">
        <input
          type="radio"
          {name}
          value={option.value}
          checked={option.value === value}
          onchange={() => (value = option.value)}
        />
        <span class="kd-filter-group__label">{option.label}</span>
        {#if !option.all}
          <span class="kd-filter-group__bar" style:--kd-count={option.count}
          ></span>
        {/if}
        <span
          class={[
            "kd-filter-group__count",
            option.all && "kd-filter-group__count--all",
          ]}
        >
          {option.count}{#if unit}<span class="kd-filter-group__unit">
              {` ${unit}`}
            </span>{/if}
        </span>
      </label>
    {/each}
  </div>
</fieldset>
