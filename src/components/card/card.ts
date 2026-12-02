import Template from "./card.template.js";

export class HdsCard extends HTMLElement {
  connectedCallback(): void {
    if (!document.getElementById("hds-card-styles")) {
      document.head.insertAdjacentHTML("beforeend", Template.render());
    }

    // An explicit role scopes a header or footer inside the card, so they
    // stop being page-level banner and contentinfo landmarks.
    if (!this.hasAttribute("role")) {
      this.setAttribute("role", "article");
    }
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
