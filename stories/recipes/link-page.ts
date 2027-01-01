/** Invented content for the recipe LinkPage. */
import type { FooterLink } from "@despokd/kd-design-system/shared";

export const links = [
  { name: "Portfolio", url: "#portfolio" },
  { name: "Photos", url: "#photos" },
  { name: "Code", url: "#code" },
  { name: "Support my work", url: "#support" },
].map((link, index) => ({ ...link, number: `0${index + 1}` }));

export const footerLinks: FooterLink[] = [
  { label: "Imprint", href: "#imprint" },
  { label: "Privacy", href: "#privacy" },
  { label: "Source code", href: "https://example.com", target: "_blank" },
];
