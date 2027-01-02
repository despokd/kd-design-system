import type { TitleProps } from "./title.js";

export interface ErrorPageProps extends Pick<TitleProps, "level"> {
  /** Says what happened, in words: "This page does not exist". */
  heading: string;
  /** The status code, three digits. It stands large in the graphic. */
  code?: string;
}

export const errorPageCode = "404";
