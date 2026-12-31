import { setStringAttribute } from "../shared/field.js";
import { adoptStyles } from "../shared/styles.js";
import { LINK_VARIANTS } from "./link.constants.js";
import { cssText } from "./link.template.js";
import type { LinkVariant } from "./link.types.js";

export class HdsLink extends HTMLElement {
  static observedAttributes = ["new-tab-label"];

  connectedCallback(): void {
    adoptStyles(this, "hds-link-styles", cssText());
  }

  // Screen readers hear this in place of the icon, which is drawn in CSS.
  attributeChangedCallback(): void {
    if (this.newTabLabel) {
      this.style.setProperty(
        "--_new-tab-label",
        `" ${CSS.escape(this.newTabLabel)}"`,
      );
    } else {
      this.style.removeProperty("--_new-tab-label");
    }
  }

  get newTabLabel(): string {
    return this.getAttribute("new-tab-label") || "";
  }

  set newTabLabel(value: string) {
    setStringAttribute(this, "new-tab-label", value);
  }

  get variant(): LinkVariant {
    const variant = this.getAttribute("variant") as LinkVariant;
    return LINK_VARIANTS.includes(variant) ? variant : "default";
  }

  set variant(value: LinkVariant) {
    setStringAttribute(this, "variant", value);
  }

  get arrow(): boolean {
    return this.hasAttribute("arrow");
  }

  set arrow(value: boolean) {
    this.toggleAttribute("arrow", Boolean(value));
  }
}

if (!customElements.get("hds-link")) {
  customElements.define("hds-link", HdsLink);
}

declare global {
  interface HTMLElementTagNameMap {
    "hds-link": HdsLink;
  }
}
