<script lang="ts">
  import "@despokd/kd-design-system/css/link-hub.css";
  import {
    linkHubLine,
    linkHubPrompt,
    linkHubStyle,
    linkHubViewBox,
    type LinkHubProps,
  } from "@despokd/kd-design-system/shared";
  import type { Snippet } from "svelte";
  import type { HTMLAttributes } from "svelte/elements";

  type Props = LinkHubProps &
    HTMLAttributes<HTMLDivElement> & {
      /** What all links belong to, such as an Avatar with the size `fill`. */
      media?: Snippet;
    };

  let {
    links,
    prompt = linkHubPrompt,
    class: className,
    style,
    media,
    ...rest
  }: Props = $props();
</script>

<div
  {...rest}
  class={["kd-link-hub", className]}
  style={[linkHubStyle(links, prompt), style].filter(Boolean).join("; ")}
>
  <div class="kd-link-hub__body">
    <div class="kd-link-hub__media">{@render media?.()}</div>
    <ul class="kd-link-hub__list">
      {#each links as { label, href, description, rel }, index (href)}
        <li class="kd-link-hub__item">
          <a class="kd-link-hub__link" {href} {rel}>
            <span class="kd-link-hub__text">
              <span class="kd-link-hub__label">{label}</span>
              {#if description !== undefined}
                <span class="kd-link-hub__description">{description}</span>
              {/if}
            </span>
          </a>
          <svg
            class="kd-link-hub__line"
            viewBox={linkHubViewBox(links.length)}
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <path d={linkHubLine(index, links.length)} />
          </svg>
          <span class="kd-link-hub__name" aria-hidden="true">{label}</span>
        </li>
      {/each}
    </ul>
    <div class="kd-link-hub__board" aria-hidden="true">{prompt}</div>
  </div>
</div>
