<script lang="ts">
  import html from "../../../stories/article.html?raw";
  import person from "../../../stories/person.svg";
  import { footerLinks, links } from "../../../stories/recipes/link-page.js";
  import "../../../stories/recipes/link-page.css";
  import {
    AppHeader,
    Article,
    Avatar,
    Button,
    Footer,
    ThemeSwitch,
    Title,
  } from "../src/index.js";

  let { text = false }: { text?: boolean } = $props();
</script>

<div class="link-page">
  <AppHeader homeHref="#" minimal>
    Example
    {#snippet actions()}<ThemeSwitch minimal />{/snippet}
  </AppHeader>
  {#if text}
    <main id="main" tabindex="-1" class="link-page__text">
      <Title level={1}>Imprint</Title>
      <!-- eslint-disable-next-line svelte/no-at-html-tags -- our own file -->
      <Article>{@html html}</Article>
    </main>
  {:else}
    <main id="main" tabindex="-1" class="link-page__profile">
      <Avatar src={person} alt="" size="large" />
      <Title level={1}>Alex Example</Title>
      <p>Builds small things for the web.</p>
      <ul class="link-page__links">
        {#each links as { name, url, number } (url)}
          <li>
            <Button href={url} variant="secondary" size="large" fullWidth>
              {#snippet leading()}{number}{/snippet}
              {name}
            </Button>
          </li>
        {/each}
      </ul>
    </main>
  {/if}
  <Footer links={footerLinks} minimal />
</div>
