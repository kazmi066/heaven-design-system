import { adoptStyles } from "../shared/styles.js";
import { cssText } from "./skip-link.template.js";

export class HdsSkipLink extends HTMLElement {
  connectedCallback(): void {
    adoptStyles(this, "hds-skip-link-styles", cssText());
  }
}

if (!customElements.get("hds-skip-link")) {
  customElements.define("hds-skip-link", HdsSkipLink);
}

declare global {
  interface HTMLElementTagNameMap {
    "hds-skip-link": HdsSkipLink;
  }
}
