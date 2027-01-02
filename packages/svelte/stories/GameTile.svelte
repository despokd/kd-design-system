<script lang="ts">
  import person from "../../../stories/person.svg";
  import { Button, Tag, Tile } from "../src/index.js";
</script>

<Tile level={2} highlighted>
  {#snippet media()}<img src={person} alt="" />{/snippet}
  {#snippet title()}Quick Sketch{/snippet}
  Draw, and let others guess.
  {#snippet meta()}
    <Tag>2 to 8 players</Tag>
    <Tag strong>Recommended</Tag>
  {/snippet}
  {#snippet actions()}<Button>Play Quick Sketch</Button>{/snippet}
</Tile>
