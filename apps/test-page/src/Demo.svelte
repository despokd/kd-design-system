<script lang="ts">
  import { Button } from "@despokd/kd-design-system-svelte";

  let count = $state(0);
  let last = $state("");

  function press(event: MouseEvent) {
    count += 1;
    last = (event.currentTarget as HTMLElement).innerText;
  }
</script>

<div class="demo">
  <div>
    <h3>Variants</h3>
    <div class="row">
      <Button onclick={press}>Send message</Button>
      <Button variant="secondary" onclick={press}>Copy code</Button>
      <Button variant="quiet" onclick={press}>Show details</Button>
      <Button variant="danger" onclick={press}>Delete entry</Button>
    </div>
  </div>
  <div>
    <h3>Large and disabled</h3>
    <div class="row">
      <Button size="large" onclick={press}>Start game</Button>
      <Button disabled onclick={press}>Save changes</Button>
    </div>
  </div>
  <div>
    <h3>Leading slot and link</h3>
    <div class="row">
      <Button variant="secondary" onclick={press}>
        {#snippet leading()}01{/snippet}Open project
      </Button>
      <Button variant="secondary" href="#vue-title">Go to Vue</Button>
    </div>
  </div>
  <div>
    <h3>Long text</h3>
    <Button onclick={press}>
      Send this unusually long message to everyone who is on the list right now
    </Button>
  </div>
</div>
<p class="result" role="status">
  {count ? `Pressed: ${last} (${count} in total)` : "Nothing pressed yet"}
</p>
