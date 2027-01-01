import type { ButtonProps } from "@despokd/kd-design-system";
import type { StoryContent } from "./source.js";

export interface ButtonStory extends StoryContent {
  args: ButtonProps;
}

export const buttonArgTypes = {
  variant: {
    control: "select",
    options: ["primary", "secondary", "quiet", "danger"],
    table: { defaultValue: { summary: "primary" } },
  },
  size: {
    control: "select",
    options: ["medium", "large"],
    table: { defaultValue: { summary: "medium" } },
  },
  type: {
    control: "select",
    options: ["button", "submit", "reset"],
    table: { defaultValue: { summary: "button" } },
  },
  href: { control: "text" },
  disabled: {
    control: "boolean",
    table: { defaultValue: { summary: "false" } },
  },
} as const;

export const buttonStories = {
  primary: { args: { variant: "primary" }, label: "Send message" },
  secondary: { args: { variant: "secondary" }, label: "Copy code" },
  quiet: { args: { variant: "quiet" }, label: "Show details" },
  danger: { args: { variant: "danger" }, label: "Delete entry" },
  large: { args: { size: "large" }, label: "Start game" },
  disabled: { args: { disabled: true }, label: "Save changes" },
  withLeading: {
    args: { variant: "secondary" },
    label: "Open project",
    leading: "01",
  },
  asLink: {
    args: { variant: "secondary", href: "#projects" },
    label: "View projects",
  },
  longText: {
    args: {},
    label:
      "Send this unusually long message to everyone who is on the list right now",
  },
} satisfies Record<string, ButtonStory>;
