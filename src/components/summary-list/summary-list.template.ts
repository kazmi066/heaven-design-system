import { linkStyles } from "../shared/styles.js";

export const cssText = (): string => `
    hds-summary-list {
      display: block;
      container-type: inline-size;
      box-sizing: border-box;
      inline-size: 100%;
      min-inline-size: 0;
      border: 1px var(--hds-border-style-solid) var(--hds-color-border);
      border-radius: var(--hds-radius-xl);
      background: var(--hds-color-surface);
      color: var(--hds-color-text);
      box-shadow: var(--hds-shadow-sm);
      font-family: var(--hds-font-family);
      font-size: var(--hds-font-size-sm);
      line-height: var(--hds-line-height-normal);
      overflow-wrap: anywhere;
    }

    hds-summary-list[hidden] {
      display: none;
    }

    hds-summary-list > dl {
      margin: 0;
      padding-inline: var(--hds-space-md);
    }

    hds-summary-list > dl > div {
      display: grid;
      gap: var(--hds-space-2xs);
      padding-block: var(--hds-space-sm);
    }

    hds-summary-list > dl > div + div {
      border-block-start: 1px var(--hds-border-style-solid)
        var(--hds-color-border);
    }

    hds-summary-list > dl > div > dt {
      font-weight: var(--hds-font-weight-semibold);
    }

    hds-summary-list > dl > div > dd {
      margin: 0;
    }

    hds-summary-list > dl > div > dd > * {
      margin-block: 0;
    }

    hds-summary-list > dl > div > dd[data-actions] {
      display: flex;
      flex-wrap: wrap;
      column-gap: var(--hds-space-md);
    }

    @container (inline-size >= 30rem) {
      hds-summary-list > dl {
        display: grid;
        grid-template-columns: minmax(0, 1fr) minmax(0, 2fr) auto;
      }

      hds-summary-list > dl > div {
        grid-template-columns: subgrid;
        grid-column: 1 / -1;
        column-gap: var(--hds-space-md);
      }

      hds-summary-list > dl > div > dd {
        grid-column: 2;
      }

      hds-summary-list > dl > div > dd[data-actions] {
        grid-row: 1;
        grid-column: 3;
        justify-content: end;
      }
    }
${linkStyles("hds-summary-list > dl")}
`;

export const css = (): string => `
  <style id="hds-summary-list-styles">
${cssText()}
  </style>
`;
