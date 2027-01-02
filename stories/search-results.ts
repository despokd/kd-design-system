/** Invented options for SearchResults, and what someone types. */
import type { SearchOption } from "@despokd/kd-design-system/shared";

export const options: SearchOption[] = [
  {
    value: "a",
    label: "Word Chain",
    description: "Find the next word in turn",
  },
  {
    value: "b",
    label: "Hidden Words",
    description: "Describe a term, never say it",
  },
  {
    value: "c",
    label: "Quick Sketch",
    description: "Draw, and let others guess",
  },
  { value: "d", label: "No description" },
];

interface Context {
  canvas: { getByRole: (role: "combobox") => HTMLElement };
  userEvent: { type: (element: HTMLElement, text: string) => Promise<void> };
}

const type =
  (text: string) =>
  ({ canvas, userEvent }: Context) =>
    userEvent.type(canvas.getByRole("combobox"), text);

export const typeMatch = type("word");
export const typeNoMatch = type("xyz");
