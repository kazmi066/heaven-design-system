import { find, setStringAttribute } from "../shared/field.js";
import type { BreadcrumbsState } from "./breadcrumbs.types.js";

export const css = (): string => `
  <style>
    :host {
      display: block;
      inline-size: 100%;
      min-inline-size: 0;
    }

    :host([hidden]) {
      display: none;
    }

    .hds-breadcrumbs {
      min-inline-size: 0;
      color: var(--hds-color-text);
      font-family: var(--hds-font-family);
      font-size: var(--hds-font-size-sm);
      font-weight: var(--hds-font-weight-regular);
      line-height: var(--hds-line-height-snug);
    }

    .hds-breadcrumbs:not(:has(.hds-breadcrumbs__item)) {
      display: none;
    }

    .hds-breadcrumbs__items {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      row-gap: var(--hds-space-2xs);
      min-inline-size: 0;
      margin: 0;
      padding: 0;
      list-style: none;
    }

    .hds-breadcrumbs__item {
      display: inline-flex;
      align-items: center;
      min-inline-size: 0;
      max-inline-size: 100%;
    }

    .hds-breadcrumbs__item:not(:last-child)::after {
      content: "";
      flex: none;
      inline-size: 0.375rem;
      block-size: 0.375rem;
      margin-inline: var(--hds-space-2xs);
      border-block-start: 1px var(--hds-border-style-solid) var(--hds-color-icon);
      border-inline-end: 1px var(--hds-border-style-solid) var(--hds-color-icon);
      rotate: 45deg;
    }

    :host(:dir(rtl)) .hds-breadcrumbs__item:not(:last-child)::after {
      rotate: -45deg;
    }

    ::slotted(*) {
      display: inline-flex;
      align-items: center;
      min-inline-size: 1.5rem;
      max-inline-size: 100%;
      min-block-size: 2rem;
      overflow-wrap: break-word;
      border-radius: var(--hds-radius-full);
      padding-block: 0.125rem;
      padding-inline: var(--hds-space-xs);
      font: inherit;
      color: var(--hds-color-text-weak);
    }

    @media (pointer: coarse) {
      ::slotted(*) {
        min-inline-size: 2.75rem;
        min-block-size: 2.75rem;
      }
    }

    ::slotted(a) {
      color: var(--hds-color-text-accent);
      text-decoration: underline;
      text-decoration-color: color-mix(in oklab, currentColor 45%, transparent);
      text-decoration-thickness: 1px;
      text-underline-offset: 0.2em;
    }

    ::slotted(a:focus-visible) {
      position: relative;
      z-index: var(--hds-z-10);
      color: var(--hds-color-text);
      text-decoration-color: currentColor;
      outline: 2px solid var(--hds-color-focus);
      outline-offset: 2px;
    }

    ::slotted([aria-current="page"]) {
      background: none;
      color: var(--hds-color-text);
      font-weight: var(--hds-font-weight-semibold);
      text-decoration-color: transparent;
    }

    @media (hover: hover) {
      ::slotted(a:hover) {
        background: var(--hds-color-accent-soft);
        color: var(--hds-color-text-on-accent-soft);
        text-decoration-color: currentColor;
      }

      ::slotted([aria-current="page"]:hover) {
        background: none;
        color: var(--hds-color-text);
        text-decoration-color: transparent;
      }
    }

    @media (prefers-reduced-motion: no-preference) {
      ::slotted(a) {
        transition-property: background-color, color, text-decoration-color;
        transition-duration: var(--hds-duration-normal);
        transition-timing-function: var(--hds-ease-out);
      }
    }

    @media (forced-colors: active) {
      .hds-breadcrumbs__item:not(:last-child)::after {
        border-color: CanvasText;
      }

      ::slotted(a),
      ::slotted([aria-current="page"]) {
        text-decoration-color: currentColor;
      }
    }
  </style>
`;

export const html = (): string => `
  <nav class="hds-breadcrumbs">
    <ol class="hds-breadcrumbs__items"></ol>
  </nav>
`;

const Template = {
  render(): string {
    return `
      ${css()}
      ${html()}
    `;
  },

  updateLabel(root: ShadowRoot, state: BreadcrumbsState): void {
    const nav = find<HTMLElement>(root, ".hds-breadcrumbs");
    nav.setAttribute("aria-label", state.label);
  },

  updateItems(root: ShadowRoot, items: readonly HTMLElement[]): void {
    const list = find<HTMLOListElement>(root, ".hds-breadcrumbs__items");

    if (list.childElementCount !== items.length) {
      const crumbs = items.map((_, index) => {
        const crumb = document.createElement("li");
        const slot = document.createElement("slot");

        crumb.className = "hds-breadcrumbs__item";
        slot.name = `item-${index}`;
        crumb.append(slot);

        return crumb;
      });

      list.replaceChildren(...crumbs);
    }

    items.forEach((node, index) => {
      const slotName = `item-${index}`;
      if (node.slot !== slotName) {
        node.slot = slotName;
      }

      setStringAttribute(
        node,
        "aria-current",
        index === items.length - 1 ? "page" : "",
      );
    });
  },
};

export default Template;
