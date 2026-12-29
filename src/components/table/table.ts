import { find } from "../shared/field.js";
import { adoptStyles } from "../shared/styles.js";
import Template, { cssText } from "./table.template.js";

export class HdsTable extends HTMLElement {
  private readonly scroller: HTMLElement;
  private readonly resizeObserver = new ResizeObserver(() => {
    this.sync();
  });

  constructor() {
    super();
    const root = this.attachShadow({ mode: "open" });
    root.innerHTML = Template.render();
    this.scroller = find<HTMLElement>(root, ".hds-table__scroller");
  }

  connectedCallback(): void {
    adoptStyles(this, "hds-table-styles", cssText());
    this.scroller.addEventListener("slotchange", this.observe);
    this.observe();
  }

  disconnectedCallback(): void {
    this.scroller.removeEventListener("slotchange", this.observe);
    this.resizeObserver.disconnect();
  }

  private readonly observe = (): void => {
    this.resizeObserver.disconnect();
    this.resizeObserver.observe(this.scroller);

    for (const child of this.children) {
      this.resizeObserver.observe(child);
    }
  };

  private sync(): void {
    const { scrollWidth, clientWidth } = this.scroller;

    Template.update(this.scroller, {
      // Both are rounded, so a table that fits can still differ by 1.
      scrollable: scrollWidth - clientWidth > 1,
      caption: this.querySelector("caption"),
    });
  }
}

if (!customElements.get("hds-table")) {
  customElements.define("hds-table", HdsTable);
}

declare global {
  interface HTMLElementTagNameMap {
    "hds-table": HdsTable;
  }
}
