const CHEVRON_MASK =
  "url('data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 24 24%22 fill=%22none%22 stroke=%22%23000%22 stroke-width=%222.5%22 stroke-linecap=%22round%22 stroke-linejoin=%22round%22%3E%3Cpath d=%22m6 9 6 6 6-6%22/%3E%3C/svg%3E')";

export const cssText = (): string => `
    hds-accordion {
      display: block;
      inline-size: 100%;
      min-inline-size: 0;
      box-sizing: border-box;
      interpolate-size: allow-keywords;
      overflow: clip;
      border: 1px var(--hds-border-style-solid) var(--hds-color-border-strong);
      border-radius: var(--hds-radius-xl);
      background: var(--hds-color-surface);
      color: var(--hds-color-text);
      box-shadow: var(--hds-shadow-sm);
      font-family: var(--hds-font-family);
      font-size: var(--hds-font-size-base);
      line-height: var(--hds-line-height-normal);
    }

    hds-accordion[hidden],
    hds-accordion:not(:has(> details)) {
      display: none;
    }

    hds-accordion > details + details {
      border-block-start: 1px var(--hds-border-style-solid)
        var(--hds-color-border-strong);
    }

    hds-accordion > details > summary {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: var(--hds-space-sm);
      box-sizing: border-box;
      min-block-size: 3rem;
      padding-block: var(--hds-space-sm);
      padding-inline: var(--hds-space-md);
      list-style: none;
      font-weight: var(--hds-font-weight-medium);
      cursor: pointer;

      &::-webkit-details-marker {
        display: none;
      }

      &::after {
        content: "";
        flex: none;
        inline-size: 1.125rem;
        block-size: 1.125rem;
        background: var(--hds-color-text-weak);
        mask: ${CHEVRON_MASK} center / contain no-repeat;
      }

      &[aria-disabled="true"] {
        cursor: not-allowed;
        opacity: 0.6;
      }

      &:focus-visible {
        border-radius: var(--hds-radius-lg);
        outline: 2px solid var(--hds-color-focus);
        outline-offset: -3px;
      }
    }

    hds-accordion > details[open] > summary::after {
      rotate: 180deg;
    }

    hds-accordion > details::details-content {
      contain: layout;
      overflow: clip;
      padding-inline: var(--hds-space-md);
      color: var(--hds-color-text-weak);
    }

    hds-accordion > details:not([open])::details-content {
      block-size: 0;
      opacity: 0;
    }

    hds-accordion > details[open]::details-content {
      padding-block-end: var(--hds-space-md);
      opacity: 1;
    }

    hds-accordion > details > :not(summary) {
      margin-block: 0;
    }

    hds-accordion > details > :not(summary) + :not(summary) {
      margin-block-start: var(--hds-space-xs);
    }

    @media (hover: hover) {
      hds-accordion > details > summary:not([aria-disabled="true"]):hover {
        background-color: var(--hds-color-surface-hover);

        &::after {
          background: var(--hds-color-text);
        }
      }
    }

    @media (prefers-reduced-motion: no-preference) {
      hds-accordion > details > summary {
        transition-property: background-color;
        transition-duration: var(--hds-duration-normal);
        transition-timing-function: var(--hds-ease-out);

        &::after {
          transition-property: rotate, background-color;
          transition-duration: var(--hds-duration-slow);
          transition-timing-function: var(--hds-ease-out);
        }
      }

      hds-accordion > details::details-content {
        transition-property: block-size, opacity, content-visibility;
        transition-duration: var(--hds-duration-slow);
        transition-timing-function: var(--hds-ease-out);
        transition-behavior: allow-discrete;
      }
    }

    @media (forced-colors: active) {
      hds-accordion > details > summary::after {
        forced-color-adjust: none;
        background: CanvasText;
      }

      hds-accordion > details > summary[aria-disabled="true"] {
        opacity: 1;
        color: GrayText;

        &::after {
          background: GrayText;
        }
      }
    }
`;

export const css = (): string => `
  <style id="hds-accordion-styles">
${cssText()}
  </style>
`;
