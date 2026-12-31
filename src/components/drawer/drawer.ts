import { HdsDialog } from "../dialog/dialog.js";
import { setStringAttribute } from "../shared/field.js";
import { DRAWER_SIDES } from "./drawer.constants.js";
import { cssText } from "./drawer.template.js";
import type { DrawerSide } from "./drawer.types.js";

/** A dialog that slides in from an edge of the screen. */
export class HdsDrawer extends HdsDialog {
  constructor() {
    super();

    const style = document.createElement("style");
    style.textContent = cssText();
    this.root.append(style);
  }

  get side(): DrawerSide {
    const side = this.getAttribute("side") as DrawerSide;
    return DRAWER_SIDES.includes(side) ? side : "end";
  }

  set side(value: DrawerSide) {
    setStringAttribute(this, "side", value);
  }
}

if (!customElements.get("hds-drawer")) {
  customElements.define("hds-drawer", HdsDrawer);
}

declare global {
  interface HTMLElementTagNameMap {
    "hds-drawer": HdsDrawer;
  }
}
