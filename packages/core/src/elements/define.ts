type Child = Node | string | false;
type Slot = (name?: string) => Node[];
type Value = string | number | boolean | object | undefined;

/** An element with attributes; `undefined` and `false` leave one out. */
export function h(
  tag: string,
  attributes: Record<string, string | boolean | undefined>,
  ...children: Child[]
): HTMLElement {
  const element = document.createElement(tag);
  for (const [name, value] of Object.entries(attributes))
    if (value !== undefined && value !== false)
      element.setAttribute(name, value === true ? "" : value);
  element.append(...children.filter((child) => child !== false));
  return element;
}

const attribute = (property: string) =>
  property.replace(/[A-Z]/g, (letter) => `-${letter.toLowerCase()}`);

/**
 * Registers a web component that renders into its own children, not into a
 * shadow root: the page's CSS, labels and forms reach it as if it were plain
 * HTML.
 *
 * Every key of `defaults` becomes a property and an attribute. The default's
 * type decides how the attribute is read: booleans by presence, numbers and
 * objects as such, everything else as text.
 *
 * `render` returns the component's root. `slot()` gives the children without a
 * `slot` attribute, `slot("name")` those with it. It runs again when a property
 * or the children change; the root stays, so it keeps its focus.
 */
export function define<Props extends object>(
  tag: string,
  defaults: Props,
  render: (props: Props, slot: Slot) => HTMLElement,
  /** Runs when the element enters the page, returns what to do when it leaves. */
  connect?: (host: HTMLElement) => () => void,
): new () => HTMLElement & Props {
  // Prerendering only needs the import to work; the browser does the rest
  if (typeof HTMLElement === "undefined") return class {} as never;

  const properties = Object.keys(defaults) as (keyof Props & string)[];

  class KdElement extends HTMLElement {
    static observedAttributes = properties.map(attribute);

    #root?: HTMLElement;
    #content: Node[] = [];
    #observer = new MutationObserver(() => this.#adopt());
    #disconnect?: () => void;

    connectedCallback() {
      // Properties set before the element was registered hide the accessors
      for (const property of properties)
        if (Object.hasOwn(this, property)) {
          const value = this[property as keyof this];
          delete this[property as keyof this];
          this[property as keyof this] = value;
        }
      this.#adopt();
      this.#disconnect = connect?.(this);
    }

    disconnectedCallback() {
      this.#observer.disconnect();
      this.#disconnect?.();
    }

    attributeChangedCallback() {
      if (this.#root) this.#render();
    }

    override focus(options?: FocusOptions) {
      this.#root?.focus(options);
    }

    override click() {
      this.#root?.click();
    }

    /** Takes in children that were added from outside. */
    #adopt() {
      const added = [...this.childNodes].filter((node) => node !== this.#root);
      const replaced = this.#root?.parentNode !== this;
      if (!replaced && !added.length) {
        this.#observer.observe(this, { childList: true });
        return;
      }
      this.#content = replaced ? added : [...this.#content, ...added];
      this.#render();
    }

    #render() {
      this.#observer.disconnect();
      const props = Object.fromEntries(
        properties.map((property) => [property, this[property as keyof this]]),
      ) as Props;
      const next = render(props, (name = "") =>
        this.#content.filter(
          (node) => (node instanceof Element ? node.slot : "") === name,
        ),
      );
      const root = this.#root;
      if (root?.tagName === next.tagName) {
        for (const { name } of [...root.attributes])
          if (!next.hasAttribute(name)) root.removeAttribute(name);
        for (const { name, value } of next.attributes)
          root.setAttribute(name, value);
        root.replaceChildren(...next.childNodes);
      } else this.#root = next;
      // Inserting the root again would take its focus
      for (const node of [...this.childNodes])
        if (node !== this.#root) node.remove();
      if (!this.#root!.isConnected) this.append(this.#root!);
      this.#observer.observe(this, { childList: true });
    }
  }

  for (const property of properties) {
    const name = attribute(property);
    const fallback = defaults[property] as Value;
    Object.defineProperty(KdElement.prototype, property, {
      configurable: true,
      enumerable: true,
      get(this: KdElement): Value {
        const value = this.getAttribute(name);
        if (typeof fallback === "boolean") return value !== null;
        if (value === null) return fallback;
        if (typeof fallback === "number") return Number(value);
        return typeof fallback === "object" ? JSON.parse(value) : value;
      },
      set(this: KdElement, value: Value) {
        if (value === undefined || value === null || value === false)
          this.removeAttribute(name);
        else
          this.setAttribute(
            name,
            value === true
              ? ""
              : typeof value === "object"
                ? JSON.stringify(value)
                : String(value),
          );
      },
    });
  }

  if (!customElements.get(tag)) customElements.define(tag, KdElement);
  return KdElement as never;
}
