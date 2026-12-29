import type { TableState } from "./table.types.js";

const PINNED =
  "hds-table[pin-first-column] > table > * > tr > :first-child:not([colspan])";

export const cssText = (): string => `
    hds-table > table {
      inline-size: 100%;
      margin: 0;
      border: 0;
      border-collapse: separate;
      border-spacing: 0;
      color: var(--hds-color-text);
      font-family: var(--hds-font-family);
      font-size: var(--hds-font-size-sm);
      line-height: var(--hds-line-height-normal);
    }

    /* Stays in view while the columns scroll sideways. */
    hds-table > table > caption {
      position: sticky;
      inset-inline-start: 0;
      box-sizing: border-box;
      /* The width of the scroll area, without its two borders. */
      inline-size: calc(100cqi - 2px);
      padding: var(--hds-space-md);
      color: var(--hds-color-text);
      font-size: var(--hds-font-size-base);
      font-weight: var(--hds-font-weight-semibold);
      line-height: var(--hds-line-height-snug);
      overflow-wrap: break-word;
      text-align: start;
    }

    hds-table > table > * > tr > :is(th, td) {
      border: 0;
      border-block-start: 1px var(--hds-border-style-solid)
        var(--hds-color-border);
      padding-block: var(--hds-space-sm);
      padding-inline: var(--hds-space-md);
      background: var(--hds-color-surface);
      font-weight: var(--hds-font-weight-regular);
      overflow-wrap: break-word;
      text-align: start;
      vertical-align: top;
    }

    hds-table > table > * > tr > th,
    hds-table > table > tfoot > tr > td {
      font-weight: var(--hds-font-weight-semibold);
    }

    hds-table > table > thead > tr > :is(th, td) {
      background: var(--hds-color-neutral-soft);
      color: var(--hds-color-text-on-neutral-soft);
      vertical-align: bottom;
    }

    hds-table > table:not(:has(> caption)) > thead > tr:first-child > *,
    hds-table > table > thead + tbody > tr:first-child > * {
      border-block-start-color: transparent;
    }

    hds-table > table > * > tr > [data-numeric] {
      font-variant-numeric: tabular-nums;
      text-align: end;
    }

    ${PINNED} {
      position: sticky;
      inset-inline-start: 0;
      z-index: var(--hds-z-10);
      border-inline-end: 1px var(--hds-border-style-solid)
        var(--hds-color-border);
    }

    /* A badge can break inside a word, which would squeeze its column. */
    hds-table > table hds-badge {
      min-inline-size: max-content;
    }

    hds-table > table a:where(:not([class])) {
      border-radius: var(--hds-radius-sm);
      color: var(--hds-color-text-accent);
      text-decoration: underline;
      text-decoration-thickness: 1px;
      text-underline-offset: 0.2em;

      &:focus-visible {
        outline: 2px solid var(--hds-color-focus);
        outline-offset: 2px;
      }
    }

    @media (hover: hover) {
      hds-table > table a:where(:not([class])):hover {
        text-decoration-thickness: 2px;
      }
    }
`;

export const css = (): string => `
  <style>
    :host {
      display: block;
      container-type: inline-size;
      inline-size: 100%;
      min-inline-size: 0;
    }

    :host([hidden]) {
      display: none;
    }

    .hds-table {
      position: relative;
      timeline-scope: --hds-table;
    }

    .hds-table__scroller {
      isolation: isolate;
      box-sizing: border-box;
      border: 1px var(--hds-border-style-solid) var(--hds-color-border);
      border-radius: var(--hds-radius-xl);
      background: var(--hds-color-surface);
      box-shadow: var(--hds-shadow-sm);
      overflow-x: auto;
      scroll-timeline: --hds-table inline;

      &:focus-visible {
        outline: 2px solid var(--hds-color-focus);
        outline-offset: 2px;
      }
    }

    /* A shadow on the side with more columns. With nothing to scroll the
       timeline is inactive, so the shadow never shows. */
    .hds-table__edge {
      position: absolute;
      inset-block: 1px;
      inset-inline-end: 1px;
      inline-size: var(--hds-radius-xl);
      border-start-end-radius: calc(var(--hds-radius-xl) - 1px);
      border-end-end-radius: calc(var(--hds-radius-xl) - 1px);
      overflow: clip;
      pointer-events: none;

      &::after {
        content: "";
        position: absolute;
        inset-block: 0;
        inset-inline-end: -1px;
        inline-size: 1px;
        box-shadow: 0 0 0.75rem 0.1875rem
          color-mix(in oklab, var(--hds-color-text) 35%, transparent);
        opacity: 0;
        animation: hds-table-edge linear both;
        animation-timeline: --hds-table;
        animation-range: calc(100% - 2rem) 100%;
      }
    }

    @keyframes hds-table-edge {
      from {
        opacity: 1;
      }

      to {
        opacity: 0;
      }
    }

    /* Keeps a focused link clear of the pinned column. */
    :host([pin-first-column]) .hds-table__scroller {
      scroll-padding-inline-start: 50%;
    }
  </style>
`;

export const html = (): string => `
  <div class="hds-table">
    <div class="hds-table__scroller">
      <slot></slot>
    </div>
    <div class="hds-table__edge"></div>
  </div>
`;

const Template = {
  render(): string {
    return `
      ${css()}
      ${html()}
    `;
  },

  // Safari does not let people focus a scroll area with the keyboard, so it
  // becomes a tab stop, but only while there is something to scroll to.
  update(scroller: HTMLElement, { scrollable, caption }: TableState): void {
    const named = scrollable && caption;

    if (scrollable) {
      scroller.tabIndex = 0;
    } else {
      scroller.removeAttribute("tabindex");
    }

    scroller.role = named ? "region" : null;
    scroller.ariaLabelledByElements = named ? [caption] : null;
  },
};

export default Template;
