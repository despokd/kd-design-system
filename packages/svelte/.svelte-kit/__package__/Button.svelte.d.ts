import "@despokd/kd-design-system/css/button.css";
import { type ButtonProps } from "@despokd/kd-design-system";
import type { Snippet } from "svelte";
import type { HTMLAnchorAttributes, HTMLButtonAttributes } from "svelte/elements";
type Native = Omit<HTMLButtonAttributes & HTMLAnchorAttributes, keyof ButtonProps>;
type Props = ButtonProps & Native & {
    /** Short text or icon in front of the label. Text becomes part of the accessible name. */
    leading?: Snippet;
    children?: Snippet;
};
declare const Button: import("svelte").Component<Props, {}, "">;
type Button = ReturnType<typeof Button>;
export default Button;
