<script lang="ts">
  import "@despokd/kd-design-system/css/text-field.css";
  import {
    textFieldClass,
    type TextFieldProps,
  } from "@despokd/kd-design-system/shared";
  import type {
    HTMLInputAttributes,
    HTMLTextareaAttributes,
  } from "svelte/elements";

  type Props = TextFieldProps &
    Omit<
      HTMLInputAttributes & HTMLTextareaAttributes,
      keyof TextFieldProps | "value"
    > & {
      /** The text in the field. */
      value?: string;
    };

  const uid = $props.id();

  let {
    label,
    hint,
    error,
    multiline = false,
    value = $bindable(),
    id = uid,
    type = "text",
    class: className,
    style,
    ...rest
  }: Props = $props();

  const message = $derived(error || hint);
  /** `class` and `style` belong to the whole, everything else to the field. */
  const field = $derived({
    "aria-invalid": error ? ("true" as const) : undefined,
    "aria-describedby": message ? `${id}-message` : undefined,
    ...rest,
    id,
    class: "kd-text-field__control",
  });
</script>

<div class={[textFieldClass, className]} {style}>
  <label class="kd-text-field__label" for={id}>{label}</label>
  {#if multiline}
    <textarea {...field} bind:value></textarea>
  {:else}
    <input {...field} {type} bind:value />
  {/if}
  <div class="kd-text-field__message" id="{id}-message" aria-live="polite">
    {message}
  </div>
</div>
