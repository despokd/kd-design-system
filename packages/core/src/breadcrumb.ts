export interface BreadcrumbItem {
  label: string;
  /** Leave it out for the page the visitor is on, which comes last. */
  href?: string;
}

export interface BreadcrumbProps {
  /** The way from the start page to this page, in this order. */
  items: BreadcrumbItem[];
  /** Names the navigation for screen readers, for translation. */
  label?: string;
}

export const breadcrumbLabel = "Breadcrumb";
