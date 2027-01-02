<script lang="ts">
  import { bin, pencil } from "../../../stories/icons.js";
  import { contacts } from "../../../stories/recipes/contact-row.js";
  import "../../../stories/recipes/contact-row.css";
  import { Avatar, IconButton, Link, Row } from "../src/index.js";
  import Icon from "./Icon.svelte";
</script>

<ul class="contact-list">
  {#each contacts as { name, initials, company, phone, email } (email)}
    <li>
      <Row level={2}>
        {#snippet media()}<Avatar {initials} alt="" size="small" />{/snippet}
        {#snippet title()}{name}{/snippet}
        {#snippet meta()}{company}{/snippet}
        <Link href="tel:{phone.replaceAll(' ', '')}">{phone}</Link>
        <Link href="mailto:{email}">{email}</Link>
        {#snippet actions()}
          <IconButton variant="quiet" label="Edit {name}">
            <Icon svg={pencil} />
          </IconButton>
          <IconButton variant="quiet" label="Delete {name}">
            <Icon svg={bin} />
          </IconButton>
        {/snippet}
      </Row>
    </li>
  {/each}
</ul>
