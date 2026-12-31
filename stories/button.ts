import type { ButtonProps } from "@despokd/kd-design-system";

export interface ButtonStory {
  args: ButtonProps;
  label: string;
  leading?: string;
}

export const buttonArgTypes = {
  variant: {
    control: "select",
    options: ["primary", "secondary", "quiet", "danger"],
  },
  size: { control: "select", options: ["medium", "large"] },
  type: { control: "select", options: ["button", "submit", "reset"] },
  href: { control: "text" },
  disabled: { control: "boolean" },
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
