import Template from "./pagination.template.js";
import {
  PAGINATION_HREF,
  PAGINATION_LABEL,
  PAGINATION_NEXT_LABEL,
  PAGINATION_PAGE_LABEL,
  PAGINATION_PREVIOUS_LABEL,
} from "./pagination.constants.js";
import type { PaginationState } from "./pagination.types.js";

const wholeNumber = (value: string | null): number =>
  Math.max(1, Math.trunc(Number(value)) || 1);

export class HdsPagination extends HTMLElement {
  static observedAttributes = [
    "current",
    "total",
    "href",
    "label",
    "previous-label",
    "next-label",
    "page-label",
  ];

  private readonly root: ShadowRoot;

  constructor() {
    super();
    this.root = this.attachShadow({ mode: "open" });
    this.root.innerHTML = Template.render(this.state);
  }

  connectedCallback(): void {
    Template.update(this.root, this.state);
  }

  attributeChangedCallback(): void {
    Template.update(this.root, this.state);
  }

  private get state(): PaginationState {
    const total = wholeNumber(this.getAttribute("total"));

    return {
      current: Math.min(wholeNumber(this.getAttribute("current")), total),
      total,
      href: this.getAttribute("href") || PAGINATION_HREF,
      label: this.getAttribute("label") || PAGINATION_LABEL,
      previousLabel:
        this.getAttribute("previous-label") || PAGINATION_PREVIOUS_LABEL,
      nextLabel: this.getAttribute("next-label") || PAGINATION_NEXT_LABEL,
      pageLabel: this.getAttribute("page-label") || PAGINATION_PAGE_LABEL,
    };
  }
}

if (!customElements.get("hds-pagination")) {
  customElements.define("hds-pagination", HdsPagination);
}

declare global {
  interface HTMLElementTagNameMap {
    "hds-pagination": HdsPagination;
  }
}
