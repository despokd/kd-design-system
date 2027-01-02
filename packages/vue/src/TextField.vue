<script setup lang="ts">
import "@despokd/kd-design-system/css/text-field.css";
import {
  textFieldClass,
  type TextFieldProps,
} from "@despokd/kd-design-system/shared";
import { computed, useAttrs, useId, type StyleValue } from "vue";

defineOptions({ inheritAttrs: false });

const props = defineProps<TextFieldProps>();

/** The text in the field. */
const value = defineModel<string>("value");

const attrs = useAttrs();
const id = useId();
const message = computed(() => props.error || props.hint);

/** `class` and `style` belong to the whole, everything else to the field. */
const field = computed(() => {
  const rest = { ...attrs };
  delete rest.class;
  delete rest.style;
  return {
    id,
    "aria-invalid": props.error ? ("true" as const) : undefined,
    "aria-describedby": message.value ? `${rest.id ?? id}-message` : undefined,
    ...rest,
  };
});

const update = (event: Event) =>
  (value.value = (event.target as HTMLInputElement).value);
</script>

<template>
  <div
    :class="[textFieldClass, $attrs.class]"
    :style="$attrs.style as StyleValue"
  >
    <label class="kd-text-field__label" :for="field.id">{{ label }}</label>
    <textarea
      v-if="multiline"
      class="kd-text-field__control"
      v-bind="field"
      :value="value"
      @input="update"
    />
    <input
      v-else
      type="text"
      class="kd-text-field__control"
      v-bind="field"
      :value="value"
      @input="update"
    />
    <div
      :id="`${field.id}-message`"
      class="kd-text-field__message"
      aria-live="polite"
    >
      {{ message }}
    </div>
  </div>
</template>
