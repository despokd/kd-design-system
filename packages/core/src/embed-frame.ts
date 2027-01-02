export interface EmbedFrameProps {
  /** Address of the embedded page. A new one shows the loading state again. */
  src: string;
  /** Names the content of the frame for screen readers. */
  label: string;
  /** Shown and read out until the page has loaded. */
  loadingLabel?: string;
  /** Read out once the page has loaded. */
  loadedLabel?: string;
}

export const embedFrameLoading = "Loading";
export const embedFrameLoaded = "Loaded";
