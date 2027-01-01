<script lang="ts">
  import html from "../../../stories/article.html?raw";
  import person from "../../../stories/person.svg";
  import { links } from "../../../stories/link-hub.js";
  import { footerLinks } from "../../../stories/recipes/link-page.js";
  import { languages } from "../../../stories/switch.js";
  import "../../../stories/recipes/link-page.css";
  import {
    AppHeader,
    Article,
    Avatar,
    Footer,
    LinkHub,
    Readout,
    Switch,
    ThemeSwitch,
    Title,
  } from "../src/index.js";

  let { text = false }: { text?: boolean } = $props();
</script>

<div class="link-page">
  <AppHeader homeHref="#" minimal>
    Example
    {#snippet actions()}
      <Switch
        label="Language"
        options={languages}
        value="en"
        variant="dropdown"
        minimal
      />
      <ThemeSwitch variant="dropdown" minimal />
    {/snippet}
  </AppHeader>
  {#if text}
    <main id="main" tabindex="-1" class="link-page__text">
      <Title level={1}>Imprint</Title>
      <!-- eslint-disable-next-line svelte/no-at-html-tags -- our own file -->
      <Article>{@html html}</Article>
    </main>
  {:else}
    <main id="main" tabindex="-1" class="link-page__start">
      <div class="link-page__intro">
        <Title level={1}>Alex Example</Title>
        <Readout label="Motto" class="link-page__readout">
          {#snippet leading()}★{/snippet}
          Builds small things for the web.
        </Readout>
      </div>
      <LinkHub {links}>
        {#snippet media()}<Avatar src={person} alt="" size="fill" />{/snippet}
      </LinkHub>
    </main>
  {/if}
  <Footer links={footerLinks} minimal />
</div>
