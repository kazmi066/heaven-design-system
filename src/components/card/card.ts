import { adoptStyles } from "../shared/styles.js";
import { cssText } from "./card.template.js";

export class HdsCard extends HTMLElement {
  private readonly internals = this.attachInternals();

  constructor() {
    super();
    // Default role scopes child <header>/<footer> so they are not page
    // landmarks, without mutating Light DOM attributes during hydration.
    this.internals.role = "article";
  }

  connectedCallback(): void {
    adoptStyles(this, "hds-card-styles", cssText());
  }
}

if (!customElements.get("hds-card")) {
  customElements.define("hds-card", HdsCard);
}

declare global {
  interface HTMLElementTagNameMap {
    "hds-card": HdsCard;
  }
}
