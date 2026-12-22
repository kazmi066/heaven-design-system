import { setStringAttribute } from "../shared/field.js";
import Template from "./breadcrumbs.template.js";
import { BREADCRUMB_LABEL } from "./breadcrumbs.constants.js";
import type { BreadcrumbsState } from "./breadcrumbs.types.js";

export class HdsBreadcrumbs extends HTMLElement {
  static observedAttributes = ["label"];

  private readonly root: ShadowRoot;
  private readonly itemsObserver = new MutationObserver(() => {
    this.syncItems();
  });

  constructor() {
    super();
    this.root = this.attachShadow({ mode: "open" });
    this.root.innerHTML = Template.render();
  }

  connectedCallback(): void {
    this.itemsObserver.observe(this, { childList: true });
    this.syncLabel();
    this.syncItems();
  }

  disconnectedCallback(): void {
    this.itemsObserver.disconnect();
  }

  attributeChangedCallback(
    _name: string,
    oldValue: string | null,
    newValue: string | null,
  ): void {
    if (oldValue !== newValue && this.root.hasChildNodes()) {
      this.syncLabel();
    }
  }

  get label(): string {
    return this.getAttribute("label") || BREADCRUMB_LABEL;
  }

  set label(value: string) {
    setStringAttribute(this, "label", value);
  }

  private get state(): BreadcrumbsState {
    return {
      label: this.label,
    };
  }

  private syncLabel(): void {
    Template.updateLabel(this.root, this.state);
  }

  private syncItems(): void {
    const items = [...this.children].filter(
      (item): item is HTMLElement => item instanceof HTMLElement,
    );

    Template.updateItems(this.root, items);
  }
}

if (!customElements.get("hds-breadcrumbs")) {
  customElements.define("hds-breadcrumbs", HdsBreadcrumbs);
}

declare global {
  interface HTMLElementTagNameMap {
    "hds-breadcrumbs": HdsBreadcrumbs;
  }
}
