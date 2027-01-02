<script setup lang="ts">
import "@despokd/kd-design-system/css/switch.css";
import {
  isLinkSwitch,
  switchClass,
  type SwitchProps,
} from "@despokd/kd-design-system/shared";
import { useId } from "vue";

withDefaults(defineProps<SwitchProps>(), { variant: "inline" });

/** The selected option. */
const value = defineModel<string>("value");

const name = useId();
</script>

<template>
  <div
    v-if="isLinkSwitch($props)"
    :class="[switchClass($props), 'kd-switch--links']"
    role="group"
    :aria-labelledby="name"
  >
    <span :id="name" class="kd-switch__label">{{ label }}</span>
    <div class="kd-switch__options">
      <a
        v-for="option in options"
        :key="option.value"
        class="kd-switch__option"
        :href="option.href"
        :hreflang="option.lang"
        :lang="option.lang"
        :title="option.hint"
        :aria-current="option.value === value ? 'true' : undefined"
      >
        <span
          >{{ option.label
          }}<span v-if="option.hint" class="kd-switch__hint">{{
            ` ${option.hint}`
          }}</span></span
        >
      </a>
    </div>
  </div>
  <label v-else-if="variant === 'dropdown'" :class="switchClass($props)">
    <span class="kd-switch__label">{{ label }}</span>
    <span class="kd-switch__field">
      <select
        class="kd-switch__select"
        @change="value = ($event.target as HTMLSelectElement).value"
      >
        <option
          v-for="option in options"
          :key="option.value"
          :value="option.value"
          :lang="option.lang"
          :selected="option.value === value"
        >
          {{ option.label }}
        </option>
      </select>
    </span>
  </label>
  <fieldset v-else :class="switchClass($props)">
    <legend class="kd-switch__label">{{ label }}</legend>
    <div class="kd-switch__options">
      <label
        v-for="option in options"
        :key="option.value"
        class="kd-switch__option"
        :lang="option.lang"
        :title="option.hint"
      >
        <input
          type="radio"
          :name="name"
          :value="option.value"
          :checked="option.value === value"
          @change="value = option.value"
        />
        <span
          >{{ option.label
          }}<span v-if="option.hint" class="kd-switch__hint">{{
            ` ${option.hint}`
          }}</span></span
        >
      </label>
    </div>
  </fieldset>
</template>
