<script setup lang="ts">
import "@despokd/kd-design-system/css/multi-select.css";
import {
  dismissDisclosure,
  multiSelectEmptyLabel,
  multiSelectSummary,
  toggleOption,
  type MultiSelectProps,
} from "@despokd/kd-design-system/shared";
import { onBeforeUnmount, onMounted, useTemplateRef } from "vue";

withDefaults(defineProps<MultiSelectProps>(), {
  emptyLabel: multiSelectEmptyLabel,
});

/** The selected options. */
const value = defineModel<string[]>("value", { default: () => [] });

const details = useTemplateRef("details");
let stop: (() => void) | undefined;
onMounted(() => (stop = dismissDisclosure(details.value!)));
onBeforeUnmount(() => stop?.());
</script>

<template>
  <fieldset class="kd-multi-select">
    <legend class="kd-multi-select__label">{{ label }}</legend>
    <details ref="details" class="kd-multi-select__field">
      <summary class="kd-multi-select__summary">
        <span>{{ multiSelectSummary(options, value, emptyLabel) }}</span>
      </summary>
      <div class="kd-multi-select__list">
        <label
          v-for="option in options"
          :key="option.value"
          class="kd-multi-select__option"
          :lang="option.lang"
        >
          <input
            type="checkbox"
            :name="name"
            :value="option.value"
            :checked="value.includes(option.value)"
            @change="
              value = toggleOption(
                value,
                option.value,
                ($event.target as HTMLInputElement).checked,
              )
            "
          />
          <span>{{ option.label }}</span>
        </label>
      </div>
    </details>
  </fieldset>
</template>
