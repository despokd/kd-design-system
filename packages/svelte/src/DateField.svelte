<script lang="ts">
  import "@despokd/kd-design-system/css/date-field.css";
  import {
    dateFieldLabels,
    dateParts,
    parseDate,
    readDate,
    setDateValidity,
    type DateFieldProps,
  } from "@despokd/kd-design-system/shared";
  import type { HTMLFieldsetAttributes } from "svelte/elements";
  import TextField from "./TextField.svelte";

  type Props = DateFieldProps &
    Omit<HTMLFieldsetAttributes, keyof DateFieldProps> & {
      /** `YYYY-MM-DD`, or `--MM-DD` without a year. Empty while the date is wrong; the form then cannot be sent. */
      value?: string;
    };

  const id = $props.id();

  let {
    label,
    value = $bindable(),
    yearOptional = false,
    min,
    max,
    hint,
    labels = dateFieldLabels,
    name,
    class: className,
    ...rest
  }: Props = $props();

  let root: HTMLFieldSetElement;
  let typed = $state(parseDate(value));
  /** Nobody has finished typing before leaving the fields. */
  let left = $state(false);

  const rules = $derived({ yearOptional, min, max });
  // A value from outside wins over what was typed
  const parts = $derived(
    (value ?? "") === readDate(typed, rules).value ? typed : parseDate(value),
  );
  const result = $derived(readDate(parts, rules));
  const problem = $derived(result.problem && labels[result.problem]);
  const error = $derived(left ? problem : undefined);

  function update(part: (typeof dateParts)[number], text = "") {
    typed = { ...parts, [part]: text };
    const next = readDate(typed, rules);
    if (!next.problem) left = false;
    value = next.value;
  }

  function onfocusout(event: FocusEvent) {
    if (!root.contains(event.relatedTarget as Node | null)) left = true;
  }

  $effect(() => setDateValidity(root, problem));
</script>

<fieldset
  {...rest}
  bind:this={root}
  class={["kd-date-field", className]}
  {onfocusout}
>
  <legend class="kd-date-field__label">{label}</legend>
  <div class="kd-date-field__parts">
    {#each dateParts as part (part)}
      <div class="kd-date-field__part kd-date-field__part--{part}">
        <TextField
          label={labels[part]}
          bind:value={() => parts[part], (text) => update(part, text)}
          inputmode="numeric"
          maxlength={part === "year" ? 4 : 2}
          autocomplete="off"
          aria-invalid={error ? "true" : undefined}
          aria-describedby={error ? `${id}-message` : undefined}
        />
      </div>
    {/each}
  </div>
  <div
    class={["kd-date-field__message", error && "kd-date-field__message--error"]}
    id="{id}-message"
    aria-live="polite"
  >
    {error ?? hint}
  </div>
  <input type="hidden" {name} value={result.value} />
</fieldset>
