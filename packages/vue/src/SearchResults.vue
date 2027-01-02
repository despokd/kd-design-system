<script setup lang="ts">
import "@despokd/kd-design-system/css/search-results.css";
import {
  connectSearchResults,
  searchResultsCount,
  searchResultsEmpty,
  type SearchResultsProps,
} from "@despokd/kd-design-system/shared";
import { onMounted, useId, useTemplateRef } from "vue";

const props = withDefaults(defineProps<SearchResultsProps>(), {
  countText: searchResultsCount,
  emptyText: searchResultsEmpty,
});

const emit = defineEmits<{
  /** Gets the `value` of the chosen option. */
  choose: [value: string];
}>();

const id = useId();
const field = useTemplateRef("field");

onMounted(() =>
  connectSearchResults(
    field.value!,
    () => props,
    (value) => emit("choose", value),
  ),
);
</script>

<template>
  <div class="kd-search-results">
    <label class="kd-search-results__name" :for="id">{{ label }}</label>
    <div ref="field" class="kd-search-results__field">
      <input
        :id="id"
        class="kd-search-results__input"
        type="text"
        role="combobox"
        autocomplete="off"
        enterkeyhint="search"
        aria-autocomplete="list"
        aria-expanded="false"
        :aria-controls="`${id}-list`"
        :placeholder="placeholder"
      />
      <ul
        :id="`${id}-list`"
        class="kd-search-results__list"
        role="listbox"
        :aria-label="label"
        hidden
      />
      <p class="kd-search-results__status" role="status" />
    </div>
  </div>
</template>
