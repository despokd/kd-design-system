<script setup lang="ts">
import person from "../../../stories/person.svg";
import { Button, Tag, Tile } from "../src/index.js";
</script>

<template>
  <Tile :level="2" highlighted>
    <template #media><img :src="person" alt="" /></template>
    <template #title>Quick Sketch</template>
    Draw, and let others guess.
    <template #meta>
      <Tag>2 to 8 players</Tag>
      <Tag strong>Recommended</Tag>
    </template>
    <template #actions><Button>Play Quick Sketch</Button></template>
  </Tile>
</template>
