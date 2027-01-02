<script setup lang="ts">
import "@despokd/kd-design-system/css/field-group.css";
import {
  fieldGroupClass,
  type FieldGroupProps,
} from "@despokd/kd-design-system/shared";

defineProps<FieldGroupProps>();

defineSlots<{
  /** The fields, each entry in an element of its own. The site lays out what is inside. */
  default?(): unknown;
  /** An icon in front of the label. */
  leading?(): unknown;
  /** Below the fields, such as a quiet Button that adds an entry. After adding, move the focus to the new field; after removing, to this button. */
  actions?(): unknown;
}>();
</script>

<template>
  <fieldset :class="fieldGroupClass">
    <legend class="kd-field-group__label">
      <span v-if="$slots.leading" class="kd-field-group__leading"
        ><slot name="leading" /></span
      >{{ label }}
    </legend>
    <div class="kd-field-group__fields"><slot /></div>
    <div v-if="$slots.actions" class="kd-field-group__actions">
      <slot name="actions" />
    </div>
  </fieldset>
</template>
