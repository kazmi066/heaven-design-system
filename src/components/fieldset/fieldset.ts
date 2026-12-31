import { setStringAttribute } from "../shared/field.js";
import Template from "./fieldset.template.js";
import type { FieldsetState } from "./fieldset.types.js";

export class HdsFieldset extends HTMLElement {
  static observedAttributes = ["label", "hint", "error-message"];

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

  get hint(): string {
    return this.getAttribute("hint") || "";
  }

  set hint(value: string) {
    setStringAttribute(this, "hint", value);
  }

  get errorMessage(): string {
    return this.getAttribute("error-message") || "";
  }

  set errorMessage(value: string) {
    setStringAttribute(this, "error-message", value);
  }

  private get state(): FieldsetState {
    return {
      label: this.label,
      hint: this.hint,
      errorMessage: this.errorMessage,
    };
  }

  private sync(): void {
    Template.update(this.root, this.state);
  }
}

if (!customElements.get("hds-fieldset")) {
  customElements.define("hds-fieldset", HdsFieldset);
}

declare global {
  interface HTMLElementTagNameMap {
    "hds-fieldset": HdsFieldset;
  }
}
