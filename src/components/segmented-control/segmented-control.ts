import { adoptStyles } from "../shared/styles.js";
import { cssText } from "./segmented-control.template.js";

export class HdsSegmentedControl extends HTMLElement {
  connectedCallback(): void {
    adoptStyles(this, "hds-segmented-control-styles", cssText());

    // A fieldset around it already groups and names the radios.
    if (
      this.hasAttribute("aria-label") ||
      this.hasAttribute("aria-labelledby")
    ) {
      this.role ??= "radiogroup";
    }
  }
}

if (!customElements.get("hds-segmented-control")) {
  customElements.define("hds-segmented-control", HdsSegmentedControl);
}

declare global {
  interface HTMLElementTagNameMap {
    "hds-segmented-control": HdsSegmentedControl;
  }
}
