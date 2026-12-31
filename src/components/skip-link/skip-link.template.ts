export const cssText = (): string => `
    hds-skip-link > a {
      position: fixed;
      inset-block-start: var(--hds-space-xs);
      inset-inline-start: var(--hds-space-xs);
      z-index: var(--hds-z-90);
      box-sizing: border-box;
      display: inline-flex;
      align-items: center;
      min-block-size: 2.75rem;
      max-inline-size: calc(100% - 2 * var(--hds-space-xs));
      border: 1px var(--hds-border-style-solid) transparent;
      border-radius: var(--hds-radius-full);
      padding-block: var(--hds-space-2xs);
      padding-inline: var(--hds-space-md);
      background: var(--hds-color-accent-strong);
      color: var(--hds-color-text-on-strong);
      box-shadow: var(--hds-shadow-lg);
      font-family: var(--hds-font-family);
      font-size: var(--hds-font-size-base);
      font-weight: var(--hds-font-weight-semibold);
      line-height: var(--hds-line-height-snug);
      text-decoration: none;
    }

    hds-skip-link > a:focus {
      outline: 2px solid var(--hds-color-focus);
      outline-offset: 2px;
    }

    /* Active counts too, or the link would vanish under the mouse button. */
    hds-skip-link > a:not(:focus, :active) {
      clip-path: inset(50%);
      pointer-events: none;
    }

    @media (hover: hover) {
      hds-skip-link > a:hover {
        background: var(--hds-color-accent-hover);
      }
    }

    @media (prefers-reduced-motion: no-preference) {
      hds-skip-link > a {
        transition-property: background-color, translate;
        transition-duration: var(--hds-duration-normal);
        transition-timing-function: var(--hds-ease-out);
      }

      hds-skip-link > a:not(:focus, :active) {
        translate: 0 -50%;
      }
    }
`;
