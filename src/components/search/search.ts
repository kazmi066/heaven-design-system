import { adoptStyles } from "../shared/styles.js";
import { cssText } from "./search.template.js";

export class HdsSearch extends HTMLElement {
  connectedCallback(): void {
    adoptStyles(this, "hds-search-styles", cssText());
    this.role ??= "search";
  }
}

if (!customElements.get("hds-search")) {
  customElements.define("hds-search", HdsSearch);
}

declare global {
  interface HTMLElementTagNameMap {
    "hds-search": HdsSearch;
  }
}
