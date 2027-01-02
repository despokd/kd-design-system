<script setup lang="ts">
import "@despokd/kd-design-system/css/date-field.css";
import {
  dateFieldLabels,
  dateParts,
  parseDate,
  readDate,
  setDateValidity,
  type DateFieldProps,
} from "@despokd/kd-design-system/shared";
import {
  computed,
  onMounted,
  ref,
  useId,
  useTemplateRef,
  watch,
  watchPostEffect,
} from "vue";
import TextField from "./TextField.vue";

const props = withDefaults(defineProps<DateFieldProps>(), {
  labels: () => dateFieldLabels,
});

/** `YYYY-MM-DD`, or `--MM-DD` without a year. Empty while the date is wrong; the form then cannot be sent. */
const value = defineModel<string>("value");

const id = useId();
const root = useTemplateRef("root");
const mounted = ref(false);
onMounted(() => (mounted.value = true));

const parts = ref(parseDate(value.value));
const result = computed(() => readDate(parts.value, props));
/** Nobody has finished typing before leaving the fields. */
const left = ref(false);
const problem = computed(() =>
  result.value.problem ? props.labels[result.value.problem] : undefined,
);
const error = computed(() => (left.value ? problem.value : undefined));

watch(value, (next = "") => {
  if (next !== result.value.value) parts.value = parseDate(next);
});

function update(part: (typeof dateParts)[number], text = "") {
  parts.value = { ...parts.value, [part]: text };
  if (!result.value.problem) left.value = false;
  value.value = result.value.value;
}

function onLeave(event: FocusEvent) {
  if (!root.value!.contains(event.relatedTarget as Node | null))
    left.value = true;
}

watchPostEffect(() => {
  if (mounted.value) setDateValidity(root.value!, problem.value);
});
</script>

<template>
  <fieldset ref="root" class="kd-date-field" @focusout="onLeave">
    <legend class="kd-date-field__label">{{ label }}</legend>
    <div class="kd-date-field__parts">
      <div
        v-for="part in dateParts"
        :key="part"
        :class="`kd-date-field__part kd-date-field__part--${part}`"
      >
        <TextField
          :label="labels[part]"
          :value="parts[part]"
          inputmode="numeric"
          :maxlength="part === 'year' ? 4 : 2"
          autocomplete="off"
          :aria-invalid="error ? 'true' : undefined"
          :aria-describedby="error ? `${id}-message` : undefined"
          @update:value="update(part, $event)"
        />
      </div>
    </div>
    <div
      :id="`${id}-message`"
      :class="[
        'kd-date-field__message',
        error && 'kd-date-field__message--error',
      ]"
      aria-live="polite"
    >
      {{ error ?? hint }}
    </div>
    <input type="hidden" :name="name" :value="result.value" />
  </fieldset>
</template>
