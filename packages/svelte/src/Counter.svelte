<script lang="ts">
  import "@despokd/kd-design-system/css/counter.css";
  import {
    counterDigits,
    type CounterProps,
  } from "@despokd/kd-design-system/shared";
  import type { HTMLAttributes } from "svelte/elements";

  let {
    value,
    label,
    class: className,
    ...rest
  }: CounterProps & HTMLAttributes<HTMLParagraphElement> = $props();
</script>

<p {...rest} class={["kd-counter", className]}>
  <span class="kd-counter__digits" aria-hidden="true">
    {#each counterDigits(value) as digit, index (index)}
      <span class="kd-counter__digit" data-digit={digit}></span>
    {/each}
  </span>
  <span class="kd-counter__value">{value}</span>
  <span class="kd-counter__label">{label}</span>
</p>
