<script lang="ts">
  import { kinds } from "../../../stories/fields.js";
  import { bin, mail, plus } from "../../../stories/icons.js";
  import "../../../stories/recipes/form-dialog.css";
  import {
    Button,
    DateField,
    FieldGroup,
    IconButton,
    Modal,
    MultiSelect,
    TextField,
  } from "../src/index.js";
  import Icon from "./Icon.svelte";

  const entries = [
    { kind: "home", email: "alex@example.org" },
    { kind: "work", email: "office@example.org" },
  ];
</script>

<Modal open heading="Alex Example" size="large">
  <form id="contact">
    <TextField label="Name" value="Alex Example" />
    <FieldGroup label="Email">
      {#snippet leading()}<Icon svg={mail} />{/snippet}
      {#each entries as { kind, email } (email)}
        <div class="form-dialog__entry">
          <MultiSelect label="Kind" options={kinds} value={[kind]} />
          <TextField label="Address" inputmode="email" value={email} />
          <IconButton variant="quiet" label="Delete {email}">
            <Icon svg={bin} />
          </IconButton>
        </div>
      {/each}
      {#snippet actions()}
        <Button variant="quiet">
          {#snippet leading()}<Icon svg={plus} />{/snippet}
          Add email
        </Button>
      {/snippet}
    </FieldGroup>
    <DateField
      label="Birthday"
      value="--03-14"
      yearOptional
      hint="Year missing"
    />
  </form>
  {#snippet actions()}
    <div class="form-dialog__delete">
      <Button variant="danger">Delete contact</Button>
    </div>
    <Button variant="secondary">Cancel</Button>
    <Button type="submit" form="contact">Save contact</Button>
  {/snippet}
</Modal>
