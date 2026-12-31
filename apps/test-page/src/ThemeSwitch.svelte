<script lang="ts">
  import { Button } from "@despokd/kd-design-system-svelte";

  const root = document.documentElement;
  const system = matchMedia("(prefers-color-scheme: light)").matches
    ? "light"
    : "dark";
  let theme = $state(root.dataset.theme ?? system);

  function choose(next: string) {
    theme = next;
    root.dataset.theme = next;
  }
</script>

<div class="row" role="group" aria-label="Theme">
  {#each ["dark", "light"] as option (option)}
    <Button
      variant={theme === option ? "primary" : "secondary"}
      aria-pressed={theme === option}
      onclick={() => choose(option)}
    >
      {option === "dark" ? "Dark" : "Light"}
    </Button>
  {/each}
</div>
