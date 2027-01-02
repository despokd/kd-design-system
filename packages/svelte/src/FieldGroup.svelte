<script lang="ts">
  import "@despokd/kd-design-system/css/field-group.css";
  import {
    fieldGroupClass,
    type FieldGroupProps,
  } from "@despokd/kd-design-system/shared";
  import type { Snippet } from "svelte";
  import type { HTMLFieldsetAttributes } from "svelte/elements";

  type Props = FieldGroupProps &
    HTMLFieldsetAttributes & {
      /** The fields, each entry in an element of its own. The site lays out what is inside. */
      children?: Snippet;
      /** An icon in front of the label. */
      leading?: Snippet;
      /** Below the fields, such as a quiet Button that adds an entry. After adding, move the focus to the new field; after removing, to this button. */
      actions?: Snippet;
    };

  let {
    label,
    class: className,
    children,
    leading,
    actions,
    ...rest
  }: Props = $props();
</script>

<fieldset {...rest} class={[fieldGroupClass, className]}>
  <legend class="kd-field-group__label">
    {#if leading}
      <span class="kd-field-group__leading">{@render leading()}</span>
    {/if}{label}
  </legend>
  <div class="kd-field-group__fields">{@render children?.()}</div>
  {#if actions}
    <div class="kd-field-group__actions">{@render actions()}</div>
  {/if}
</fieldset>
