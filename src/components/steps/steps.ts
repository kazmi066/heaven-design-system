import { setStringAttribute } from "../shared/field.js";
import { adoptStyles } from "../shared/styles.js";
import { cssText } from "./steps.template.js";

export class HdsSteps extends HTMLElement {
  static observedAttributes = ["done-label"];

  connectedCallback(): void {
    adoptStyles(this, "hds-steps-styles", cssText());
  }

  // Screen readers hear this in place of the check mark, which is drawn in CSS.
  attributeChangedCallback(): void {
    if (this.doneLabel) {
      this.style.setProperty(
        "--_done-label",
        `"${CSS.escape(this.doneLabel)}"`,
      );
    } else {
      this.style.removeProperty("--_done-label");
    }
  }

  get doneLabel(): string {
    return this.getAttribute("done-label") || "";
  }

  set doneLabel(value: string) {
    setStringAttribute(this, "done-label", value);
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
