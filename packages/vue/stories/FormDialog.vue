<script setup lang="ts">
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
import Icon from "./Icon.vue";

const entries = [
  { kind: "home", email: "alex@example.org" },
  { kind: "work", email: "office@example.org" },
];
</script>

<template>
  <Modal open heading="Alex Example" size="large">
    <form id="contact">
      <TextField label="Name" value="Alex Example" />
      <FieldGroup label="Email">
        <template #leading><Icon :svg="mail" /></template>
        <div
          v-for="{ kind, email } in entries"
          :key="email"
          class="form-dialog__entry"
        >
          <MultiSelect label="Kind" :options="kinds" :value="[kind]" />
          <TextField label="Address" inputmode="email" :value="email" />
          <IconButton variant="quiet" :label="`Delete ${email}`"
            ><Icon :svg="bin"
          /></IconButton>
        </div>
        <template #actions>
          <Button variant="quiet">
            <template #leading><Icon :svg="plus" /></template>Add email
          </Button>
        </template>
      </FieldGroup>
      <DateField
        label="Birthday"
        value="--03-14"
        year-optional
        hint="Year missing"
      />
    </form>
    <template #actions>
      <div class="form-dialog__delete">
        <Button variant="danger">Delete contact</Button>
      </div>
      <Button variant="secondary">Cancel</Button>
      <Button type="submit" form="contact">Save contact</Button>
    </template>
  </Modal>
</template>
