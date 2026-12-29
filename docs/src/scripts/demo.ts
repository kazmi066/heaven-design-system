import type { HdsSelectInput } from "../../../src/components/select-input/select-input";
import type { HdsSwitchInput } from "../../../src/components/switch-input/switch-input";
import type { ControlValues, Playground } from "../lib/demo";
import { renderElement } from "../lib/demo";
import { highlight } from "../lib/html";
import { simulateReducedMotion } from "./reduced-motion";

type Field = HTMLElement & { value: string; checked?: boolean };

const site = document.documentElement;

/** Updates in place when the element is the same, so focus and state survive. */
const patch = (stage: Element, html: string): void => {
  const template = document.createElement("template");
  template.innerHTML = html;
  const next = template.content.firstElementChild;
  const current = stage.firstElementChild;

  if (
    !next ||
    !current ||
    stage.childElementCount !== 1 ||
    template.content.childElementCount !== 1 ||
    current.localName !== next.localName
  ) {
    stage.innerHTML = html;
    return;
  }

  for (const name of current.getAttributeNames()) {
    if (!next.hasAttribute(name)) {
      current.removeAttribute(name);
    }
  }

  for (const name of next.getAttributeNames()) {
    current.setAttribute(name, next.getAttribute(name) ?? "");
  }

  if (current.innerHTML !== next.innerHTML) {
    current.innerHTML = next.innerHTML;
  }
};

class DocsDemo extends HTMLElement {
  private readonly frame = this.querySelector("iframe")!;
  private readonly code = this.querySelector("pre")!;
  private readonly playground: Playground | null = this.dataset.playground
    ? JSON.parse(this.dataset.playground)
    : null;
  private readonly siteObserver = new MutationObserver(() => {
    this.followSite();
    this.updateDisplay();
  });

  connectedCallback(): void {
    this.followSite();
    this.addEventListener("input", this.handleInput);
    this.frame.addEventListener("load", this.handleLoad);
    this.siteObserver.observe(site, {
      attributeFilter: ["data-theme", "data-palette"],
    });
    this.handleLoad();
  }

  disconnectedCallback(): void {
    this.removeEventListener("input", this.handleInput);
    this.frame.removeEventListener("load", this.handleLoad);
    this.siteObserver.disconnect();
  }

  /** Null until the lazy-loaded preview page is ready. */
  private get stage(): HTMLElement | null {
    const page = this.frame.contentDocument;
    return page?.readyState === "complete"
      ? page.querySelector<HTMLElement>("[data-stage]")
      : null;
  }

  private field<T extends Field>(name: string): T {
    return this.querySelector<T>(`[data-field="${name}"]`)!;
  }

  private readonly handleInput = (event: Event): void => {
    const name = (event.target as HTMLElement).dataset.field;

    if (name?.startsWith("display-")) {
      this.updateDisplay();
    } else if (name) {
      this.updateElement();
    }
  };

  private readonly handleLoad = (): void => {
    this.updateElement();
    this.updateDisplay();
  };

  private followSite(): void {
    this.field<HdsSwitchInput>("display-dark").checked =
      site.dataset.theme === "dark";
    this.field<HdsSelectInput>("display-palette").value =
      site.dataset.palette ?? "default";
  }

  private updateElement(): void {
    if (this.playground) {
      const values: ControlValues = {};

      for (const { name, kind } of this.playground.controls) {
        const field = this.field(name);
        values[name] = kind === "switch" ? Boolean(field.checked) : field.value;
      }

      const html = renderElement(this.playground, values);

      if (html !== this.code.textContent) {
        this.code.innerHTML = highlight(html);
      }
    }

    if (this.stage) {
      this.stage.toggleAttribute("data-wide", "wide" in this.dataset);
      this.stage.toggleAttribute("data-tall", "tall" in this.dataset);
      patch(this.stage, this.code.textContent ?? "");
      this.updateMotion();
    }
  }

  private updateDisplay(): void {
    const page = this.stage?.ownerDocument.documentElement;

    if (!page) {
      return;
    }

    page.dataset.theme = this.field("display-dark").checked ? "dark" : "light";
    page.dataset.palette = this.field("display-palette").value;
    page.dir = this.field("display-rtl").checked ? "rtl" : "ltr";
    page.style.fontSize = this.field("display-text").value;
    this.updateMotion();
  }

  private updateMotion(): void {
    simulateReducedMotion(
      this.frame.contentDocument!,
      Boolean(this.field("display-motion").checked),
    );
  }
}

customElements.define("docs-demo", DocsDemo);
