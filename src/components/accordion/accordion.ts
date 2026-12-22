import { adoptStyles } from "../shared/styles.js";
import { cssText } from "./accordion.template.js";

export class HdsAccordion extends HTMLElement {
  connectedCallback(): void {
    adoptStyles(this, "hds-accordion-styles", cssText());
  }
}

if (!customElements.get("hds-accordion")) {
  customElements.define("hds-accordion", HdsAccordion);
}

declare global {
  interface HTMLElementTagNameMap {
    "hds-accordion": HdsAccordion;
  }
}
