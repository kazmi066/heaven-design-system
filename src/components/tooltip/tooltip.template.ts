export const cssText = (): string => `
    hds-tooltip {
      display: inline-block;
      anchor-scope: --hds-tooltip;
    }

    hds-tooltip[hidden] {
      display: none;
    }

    hds-tooltip > :first-child {
      anchor-name: --hds-tooltip;
    }

    .hds-tooltip__tip {
      --_gap: var(--hds-space-2xs);
      --_shift: 0.25rem;
      box-sizing: border-box;
      inline-size: max-content;
      max-inline-size: min(18rem, 100%);
      border: 1px var(--hds-border-style-solid) transparent;
      border-radius: var(--hds-radius-lg);
      padding-block: var(--hds-space-2xs);
      padding-inline: var(--hds-space-xs);
      background: var(--hds-color-text);
      color: var(--hds-color-surface);
      font-family: var(--hds-font-family);
      font-size: var(--hds-font-size-sm);
      font-weight: var(--hds-font-weight-medium);
      line-height: var(--hds-line-height-normal);
      overflow-wrap: anywhere;
      text-wrap: balance;
      opacity: 0;

      &:popover-open {
        opacity: 1;
      }
    }

    @supports (position-area: block-start) {
      .hds-tooltip__tip {
        inset: auto;
        margin-block: var(--_gap);
        margin-inline: 0;
        position-anchor: --hds-tooltip;
        position-area: block-start;
        position-try-fallbacks:
          flip-block,
          block-start span-inline-end,
          block-start span-inline-start,
          block-end span-inline-end,
          block-end span-inline-start;
      }

      hds-tooltip[placement="bottom"] > .hds-tooltip__tip {
        --_shift: -0.25rem;
        position-area: block-end;
      }
    }

    @supports not (position-area: block-start) {
      .hds-tooltip__tip {
        margin-block-end: var(--hds-space-md);
      }
    }

    @media (prefers-reduced-motion: no-preference) {
      .hds-tooltip__tip {
        translate: 0 var(--_shift);
        transition-property: opacity, translate, display, overlay;
        transition-duration: var(--hds-duration-normal);
        transition-timing-function: var(--hds-ease-out);
        transition-behavior: allow-discrete;

        &:popover-open {
          translate: 0 0;

          @starting-style {
            opacity: 0;
            translate: 0 var(--_shift);
          }
        }
      }
    }

    @media (forced-colors: active) {
      .hds-tooltip__tip {
        border-color: CanvasText;
      }
    }
`;
