/** Line icons on a 20px grid, for the stories. Websites bring their own. */
const icon = (path: string) =>
  `<svg viewBox="0 0 20 20" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="${path}"/></svg>`;

export const pencil = icon("M3 17l1-4L14 3l3 3L7 16zM12 5l3 3");
export const bin = icon("M3 5h14M8 5V2h4v3M5 5l1 13h8l1-13M8 8v7M12 8v7");
export const plus = icon("M10 3v14M3 10h14");
export const mail = icon("M2 4h16v12H2zM2 5l8 6 8-6");
export const upload = icon("M10 14V3M5 8l5-5 5 5M3 18h14");
