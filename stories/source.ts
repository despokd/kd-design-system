/** What a story shows, independent of the framework. */
export interface StoryContent {
  label: string;
  leading?: string;
}

const attribute = (
  framework: "svelte" | "vue",
  [name, value]: [string, unknown],
): string => {
  if (value === true) return ` ${name}`;
  if (typeof value === "string") return ` ${name}="${value}"`;
  return framework === "vue"
    ? ` :${name}="${String(value)}"`
    : ` ${name}={${String(value)}}`;
};

/** Makes "Show code" print what a website writes, with the current controls. */
export const storySource = (
  framework: "svelte" | "vue",
  component: string,
  { label, leading }: StoryContent,
) => ({
  docs: {
    source: {
      transform: (_code: string, { args }: { args: object }): string => {
        const attributes = Object.entries(args)
          .filter(([, value]) => value !== undefined && value !== false)
          .map((entry) => attribute(framework, entry))
          .join("");
        const slot =
          framework === "vue"
            ? `<template #leading>${leading}</template>`
            : `{#snippet leading()}${leading}{/snippet}`;
        const content = leading ? `\n  ${slot}\n  ${label}\n` : label;
        return `<${component}${attributes}>${content}</${component}>`;
      },
    },
  },
});
