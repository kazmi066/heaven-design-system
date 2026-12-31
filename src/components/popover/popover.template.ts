import { floatingPanelStyles } from "../shared/floating.js";
import { linkStyles } from "../shared/styles.js";

export const cssText = (): string => `
    hds-popover {
      display: inline-block;
      anchor-scope: --hds-popover;
    }

    hds-popover[hidden] {
      display: none;
    }

    hds-popover > :first-child {
      anchor-name: --hds-popover;
    }

    hds-popover > [popover] {
      --_gap: var(--hds-space-2xs);
      box-sizing: border-box;
      inline-size: max-content;
      max-inline-size: min(22rem, 100%);
      max-block-size: calc(100dvb - 2 * var(--hds-space-md));
      border: 1px var(--hds-border-style-solid) var(--hds-color-border);
      border-radius: var(--hds-radius-xl);
      padding: var(--hds-space-md);
      background: var(--hds-color-surface);
      color: var(--hds-color-text);
      box-shadow: var(--hds-shadow-lg);
      font-family: var(--hds-font-family);
      font-size: var(--hds-font-size-base);
      line-height: var(--hds-line-height-normal);
      overflow-wrap: anywhere;
      overflow-y: auto;
      overscroll-behavior: contain;
      opacity: 0;

      &:popover-open {
        opacity: 1;
      }

      & > * + * {
        margin-block-start: var(--hds-space-sm);
      }

      & > :first-child {
        margin-block-start: 0;
      }

      & > :last-child {
        margin-block-end: 0;
      }
    }

${linkStyles("hds-popover > [popover]")}

${floatingPanelStyles("hds-popover")}

    @media (forced-colors: active) {
      hds-popover > [popover] {
        border-color: CanvasText;
      }
    }
`;
