import { adoptStyles } from "../shared/styles.js";
import { cssText } from "./steps.template.js";

export class HdsSteps extends HTMLElement {
  connectedCallback(): void {
    adoptStyles(this, "hds-steps-styles", cssText());
  }

  get vertical(): boolean {
    return this.hasAttribute("vertical");
  }

  set vertical(value: boolean) {
    this.toggleAttribute("vertical", Boolean(value));
  }

  get complete(): boolean {
    return this.hasAttribute("complete");
  }

  set complete(value: boolean) {
    this.toggleAttribute("complete", Boolean(value));
  }
}

if (!customElements.get("hds-steps")) {
  customElements.define("hds-steps", HdsSteps);
}

declare global {
  interface HTMLElementTagNameMap {
    "hds-steps": HdsSteps;
  }
}
