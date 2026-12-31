import type { ErrorSummaryItem } from "./error-summary.types.js";

export const cssText = (): string => `
    hds-error-summary {
      display: block;
      box-sizing: border-box;
      border: 2px var(--hds-border-style-solid) var(--hds-color-text-danger);
      border-radius: var(--hds-radius-xl);
      padding: var(--hds-space-md);
      background: var(--hds-color-surface);
      color: var(--hds-color-text);
      font-family: var(--hds-font-family);
      font-size: var(--hds-font-size-base);
      line-height: var(--hds-line-height-normal);
      overflow-wrap: anywhere;
      /* Keeps the focus ring in view after the page scrolls here. */
      scroll-margin-block-start: var(--hds-space-xs);
    }

    hds-error-summary:not(:has(li)),
    hds-error-summary[hidden] {
      display: none;
    }

    hds-error-summary:focus {
      outline: 2px solid var(--hds-color-focus);
      outline-offset: 2px;
    }

    hds-error-summary > * {
      margin: 0;
    }

    hds-error-summary > * + * {
      margin-block-start: var(--hds-space-xs);
    }

    hds-error-summary > :is(h1, h2, h3, h4, h5, h6) {
      font-family: inherit;
      font-size: var(--hds-font-size-md);
      font-weight: var(--hds-font-weight-semibold);
      line-height: var(--hds-line-height-snug);
    }

    hds-error-summary > ul {
      display: grid;
      gap: var(--hds-space-2xs);
      padding: 0;
      /* An empty marker, because "none" stops Safari from reading out a list. */
      list-style-type: "";
    }

    hds-error-summary a {
      display: inline-block;
      border-radius: var(--hds-radius-sm);
      color: var(--hds-color-text-danger);
      font-weight: var(--hds-font-weight-semibold);
      text-decoration: underline;
      text-decoration-thickness: 1px;
      text-underline-offset: 0.2em;

      &:focus-visible {
        outline: 2px solid var(--hds-color-focus);
        outline-offset: 2px;
      }
    }

    @media (hover: hover) {
      hds-error-summary a:hover {
        text-decoration-thickness: 2px;
      }
    }
`;

export const listItems = (items: readonly ErrorSummaryItem[]): HTMLElement[] =>
  items.map(({ id, message }) => {
    const item = document.createElement("li");
    const link = document.createElement("a");

    link.href = `#${encodeURIComponent(id)}`;
    link.textContent = message;
    item.append(link);

    return item;
  });
