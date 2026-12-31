import { setStringAttribute } from "../shared/field.js";
import Template from "./progress.template.js";
import type { ProgressState } from "./progress.types.js";

const DEFAULT_MAX = 100;

export class HdsProgress extends HTMLElement {
  static observedAttributes = ["label", "value", "max", "value-text"];

  private readonly root: ShadowRoot;

  constructor() {
    super();
    this.root = this.attachShadow({ mode: "open" });
    this.root.innerHTML = Template.render();
  }

  connectedCallback(): void {
    this.sync();
  }

  attributeChangedCallback(
    _name: string,
    oldValue: string | null,
    newValue: string | null,
  ): void {
    if (oldValue !== newValue) {
      this.sync();
    }
  }

  get label(): string {
    return this.getAttribute("label") || "";
  }

  set label(value: string) {
    setStringAttribute(this, "label", value);
  }

  /** Null while nobody knows how long the task will take. */
  get value(): number | null {
    const value = Number.parseFloat(this.getAttribute("value") ?? "");
    return Number.isNaN(value) ? null : Math.min(Math.max(value, 0), this.max);
  }

  set value(value: number | null) {
    if (value === null) {
      this.removeAttribute("value");
    } else {
      this.setAttribute("value", String(value));
    }
  }

  get max(): number {
    const max = Number.parseFloat(this.getAttribute("max") ?? "");
    return max > 0 ? max : DEFAULT_MAX;
  }

  set max(value: number) {
    this.setAttribute("max", String(value));
  }

  get valueText(): string {
    return this.getAttribute("value-text") || "";
  }

  set valueText(value: string) {
    setStringAttribute(this, "value-text", value);
  }

  private get state(): ProgressState {
    return {
      label: this.label,
      value: this.value,
      max: this.max,
      valueText: this.valueText,
    };
  }

  private sync(): void {
    Template.update(this.root, this.state);
  }
}

if (!customElements.get("hds-progress")) {
  customElements.define("hds-progress", HdsProgress);
}

declare global {
  interface HTMLElementTagNameMap {
    "hds-progress": HdsProgress;
  }
}
