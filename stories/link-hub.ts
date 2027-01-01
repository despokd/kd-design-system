/** Invented links for LinkHub and the recipe LinkPage. */
import type { LinkHubLink } from "@despokd/kd-design-system/shared";

export const links: LinkHubLink[] = [
  { label: "Portfolio", href: "#portfolio" },
  { label: "Photos", href: "#photos", description: "photos.example/alex" },
  { label: "Code", href: "#code", description: "code.example/alex" },
  { label: "Videos", href: "#videos", description: "videos.example/@alex" },
  {
    label: "Support my work",
    href: "#support",
    description: "tips.example/alex",
  },
];

export const longLinks: LinkHubLink[] = [
  {
    label: "A label that is much longer than usual and needs several lines",
    href: "#long",
    description:
      "a-very-long-address-without-any-space.example/and/a/path/that/goes/on",
  },
  { label: "Short", href: "#short" },
];
