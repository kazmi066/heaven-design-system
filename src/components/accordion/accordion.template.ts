const CHEVRON_MASK =
  "url('data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 24 24%22 fill=%22none%22 stroke=%22%23000%22 stroke-width=%222.5%22 stroke-linecap=%22round%22 stroke-linejoin=%22round%22%3E%3Cpath d=%22m6 9 6 6 6-6%22/%3E%3C/svg%3E')";

export const cssText = (): string => `
    hds-accordion {
      --_radius: calc(var(--hds-radius-2xl) - var(--hds-space-2xs));
      display: grid;
      grid-template-columns: minmax(0, 1fr);
      gap: var(--hds-space-2xs);
      inline-size: 100%;
      min-inline-size: 0;
      box-sizing: border-box;
      interpolate-size: allow-keywords;
      border-radius: var(--hds-radius-2xl);
      padding: var(--hds-space-2xs);
      background: var(--hds-color-neutral-soft);
      color: var(--hds-color-text);
      font-family: var(--hds-font-family);
      font-size: var(--hds-font-size-base);
      line-height: var(--hds-line-height-normal);
    }

    hds-accordion[hidden],
    hds-accordion:not(:has(> details)) {
      display: none;
    }

    hds-accordion > details {
      box-sizing: border-box;
      border: 1px var(--hds-border-style-solid) transparent;
      border-radius: var(--_radius);
    }

    hds-accordion > details[open] {
      background: var(--hds-color-surface);
      box-shadow: var(--hds-shadow-sm);
    }

    hds-accordion > details > summary {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: var(--hds-space-sm);
      box-sizing: border-box;
      min-block-size: 3rem;
      border-radius: calc(var(--_radius) - 1px);
      padding-block: var(--hds-space-sm);
      padding-inline: var(--hds-space-md);
      list-style: none;
      font-weight: var(--hds-font-weight-semibold);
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
        background-color: color-mix(
          in oklab,
          var(--hds-color-surface) 60%,
          transparent
        );

        &::after {
          background: var(--hds-color-text);
        }
      }
    }

    @media (prefers-reduced-motion: no-preference) {
      hds-accordion > details {
        transition-property: background-color, box-shadow;
        transition-duration: var(--hds-duration-slow);
        transition-timing-function: var(--hds-ease-out);
      }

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
