<script lang="ts">
  import "@despokd/kd-design-system/css/embed-frame.css";
  import {
    embedFrameLoaded,
    embedFrameLoading,
    type EmbedFrameProps,
  } from "@despokd/kd-design-system/shared";
  import type { Snippet } from "svelte";
  import type { HTMLAttributes } from "svelte/elements";
  import Loading from "./Loading.svelte";

  type Props = EmbedFrameProps &
    Omit<HTMLAttributes<HTMLDivElement>, "title"> & {
      /** What the frame shows, at the start of the bar. */
      title?: Snippet;
      /** Buttons at the end of the bar. */
      actions?: Snippet;
      /** A note below the loading display, such as whose privacy policy applies. */
      children?: Snippet;
    };

  let {
    src,
    label,
    loadingLabel = embedFrameLoading,
    loadedLabel = embedFrameLoaded,
    class: className,
    title,
    actions,
    children,
    ...rest
  }: Props = $props();

  // A new address starts over
  let loaded = $derived.by(() => {
    void src;
    return false;
  });
</script>

<div {...rest} class={["kd-embed-frame", className]}>
  <div class="kd-embed-frame__bar">
    <div class="kd-embed-frame__title">{@render title?.()}</div>
    <div class="kd-embed-frame__actions">{@render actions?.()}</div>
  </div>
  <div class="kd-embed-frame__view">
    <iframe
      class="kd-embed-frame__frame"
      title={label}
      {src}
      onload={() => (loaded = true)}
    ></iframe>
    <div class="kd-embed-frame__cover" hidden={loaded}>
      <Loading label={loadingLabel} />
      <div class="kd-embed-frame__note">{@render children?.()}</div>
    </div>
  </div>
  <p class="kd-embed-frame__status" role="status">
    {loaded ? loadedLabel : ""}
  </p>
</div>
