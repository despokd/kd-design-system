<script setup lang="ts">
import { ref } from "vue";
import { Button } from "@despokd/kd-design-system-vue";

const count = ref(0);
const last = ref("");

function press(event: MouseEvent) {
  count.value += 1;
  last.value = (event.currentTarget as HTMLElement).innerText;
}
</script>

<template>
  <div class="demo">
    <div>
      <h3>Variants</h3>
      <div class="row">
        <Button @click="press">Send message</Button>
        <Button variant="secondary" @click="press">Copy code</Button>
        <Button variant="quiet" @click="press">Show details</Button>
        <Button variant="danger" @click="press">Delete entry</Button>
      </div>
    </div>
    <div>
      <h3>Large and disabled</h3>
      <div class="row">
        <Button size="large" @click="press">Start game</Button>
        <Button disabled @click="press">Save changes</Button>
      </div>
    </div>
    <div>
      <h3>Leading slot and link</h3>
      <div class="row">
        <Button variant="secondary" @click="press"
          ><template #leading>01</template>Open project</Button
        >
        <Button variant="secondary" href="#svelte-title">Go to Svelte</Button>
      </div>
    </div>
    <div>
      <h3>Long text</h3>
      <Button @click="press"
        >Send this unusually long message to everyone who is on the list right
        now</Button
      >
    </div>
  </div>
  <p class="result" role="status">
    {{ count ? `Pressed: ${last} (${count} in total)` : "Nothing pressed yet" }}
  </p>
</template>
