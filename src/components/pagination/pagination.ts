import { setStringAttribute } from "../shared/field.js";
import Template from "./pagination.template.js";
import {
  PAGINATION_HREF,
  PAGINATION_LABEL,
  PAGINATION_NEXT_LABEL,
  PAGINATION_OF_LABEL,
  PAGINATION_PAGE_LABEL,
  PAGINATION_PREVIOUS_LABEL,
} from "./pagination.constants.js";
import type {
  PaginationNavigateDetail,
  PaginationState,
} from "./pagination.types.js";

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
    "of-label",
  ];

  private readonly root: ShadowRoot;

  constructor() {
    super();
    this.root = this.attachShadow({ mode: "open" });
    this.root.innerHTML = Template.render();
  }

  connectedCallback(): void {
    this.root.addEventListener("click", this.handleClick);
    Template.update(this.root, this.state);
  }

  disconnectedCallback(): void {
    this.root.removeEventListener("click", this.handleClick);
  }

  attributeChangedCallback(
    _name: string,
    oldValue: string | null,
    newValue: string | null,
  ): void {
    if (oldValue !== newValue && this.isConnected) {
      Template.update(this.root, this.state);
    }
  }

  get current(): number {
    return Math.min(wholeNumber(this.getAttribute("current")), this.total);
  }

  set current(value: number) {
    this.setAttribute("current", String(wholeNumber(String(value))));
  }

  get total(): number {
    return wholeNumber(this.getAttribute("total"));
  }

  set total(value: number) {
    this.setAttribute("total", String(wholeNumber(String(value))));
  }

  get href(): string {
    return this.getAttribute("href") || PAGINATION_HREF;
  }

  set href(value: string) {
    setStringAttribute(this, "href", value);
  }

  get label(): string {
    return this.getAttribute("label") || PAGINATION_LABEL;
  }

  set label(value: string) {
    setStringAttribute(this, "label", value);
  }

  get previousLabel(): string {
    return this.getAttribute("previous-label") || PAGINATION_PREVIOUS_LABEL;
  }

  set previousLabel(value: string) {
    setStringAttribute(this, "previous-label", value);
  }

  get nextLabel(): string {
    return this.getAttribute("next-label") || PAGINATION_NEXT_LABEL;
  }

  set nextLabel(value: string) {
    setStringAttribute(this, "next-label", value);
  }

  get pageLabel(): string {
    return this.getAttribute("page-label") || PAGINATION_PAGE_LABEL;
  }

  set pageLabel(value: string) {
    setStringAttribute(this, "page-label", value);
  }

  get ofLabel(): string {
    return this.getAttribute("of-label") || PAGINATION_OF_LABEL;
  }

  set ofLabel(value: string) {
    setStringAttribute(this, "of-label", value);
  }

  private get state(): PaginationState {
    const total = this.total;

    return {
      current: Math.min(wholeNumber(this.getAttribute("current")), total),
      total,
      href: this.href,
      label: this.label,
      previousLabel: this.previousLabel,
      nextLabel: this.nextLabel,
      pageLabel: this.pageLabel,
      ofLabel: this.ofLabel,
    };
  }

  private readonly handleClick = (event: Event): void => {
    const target = event.target instanceof Element ? event.target : null;
    const link = target?.closest<HTMLAnchorElement>("a[data-page]");

    if (!link) {
      return;
    }

    const page = Number(link.dataset.page);
    const navEvent = new CustomEvent<PaginationNavigateDetail>(
      "hds-pagination-navigate",
      {
        bubbles: true,
        cancelable: true,
        detail: { page, href: link.getAttribute("href") || "" },
      },
    );

    if (!this.dispatchEvent(navEvent)) {
      event.preventDefault();
    }
  };
}

if (!customElements.get("hds-pagination")) {
  customElements.define("hds-pagination", HdsPagination);
}

declare global {
  interface HTMLElementTagNameMap {
    "hds-pagination": HdsPagination;
  }

  interface HTMLElementEventMap {
    "hds-pagination-navigate": CustomEvent<PaginationNavigateDetail>;
  }
}
