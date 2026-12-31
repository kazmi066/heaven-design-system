import { adoptStyles } from "../shared/styles.js";
import { cssText } from "./summary-list.template.js";

export class HdsSummaryList extends HTMLElement {
  connectedCallback(): void {
    adoptStyles(this, "hds-summary-list-styles", cssText());
  }
}

if (!customElements.get("hds-summary-list")) {
  customElements.define("hds-summary-list", HdsSummaryList);
}

declare global {
  interface HTMLElementTagNameMap {
    "hds-summary-list": HdsSummaryList;
  }
}
