export const cssText = (): string => `
    hds-segmented-control {
      position: relative;
      isolation: isolate;
      display: inline-grid;
      grid-auto-columns: minmax(0, 1fr);
      grid-auto-flow: column;
      gap: var(--hds-space-2xs);
      box-sizing: border-box;
      max-inline-size: 100%;
      border: 1px var(--hds-border-style-solid) transparent;
      border-radius: var(--hds-radius-full);
      padding: var(--hds-space-2xs);
      background: var(--hds-color-neutral-soft);
      color: var(--hds-color-text-on-neutral-soft);
      font-family: var(--hds-font-family);
      font-size: var(--hds-font-size-sm);
      font-weight: var(--hds-font-weight-medium);
      line-height: var(--hds-line-height-snug);
      anchor-scope: --hds-segment;
    }

    hds-segmented-control[hidden] {
      display: none;
    }

    hds-segmented-control > label {
      position: relative;
      display: flex;
      align-items: center;
      justify-content: center;
      gap: var(--hds-space-xs);
      box-sizing: border-box;
      min-inline-size: 0;
      min-block-size: 2.75rem;
      border-radius: var(--hds-radius-full);
      padding-block: var(--hds-space-2xs);
      padding-inline: var(--hds-space-md);
      text-align: center;
      overflow-wrap: anywhere;
      cursor: pointer;

      &:has(:checked) {
        background: var(--hds-color-accent-strong);
        color: var(--hds-color-text-on-strong);
      }

      &:has(:focus-visible) {
        outline: 2px solid var(--hds-color-focus);
        outline-offset: 1px;
      }

      &:has(:disabled) {
        opacity: 0.55;
        cursor: not-allowed;
      }

      & > svg {
        flex: none;
        inline-size: 1.25rem;
        block-size: 1.25rem;
      }
    }

    /* Covers the label, so touch screen readers find it by its whole shape. */
    hds-segmented-control > label > input {
      position: absolute;
      inset: 0;
      inline-size: 100%;
      block-size: 100%;
      margin: 0;
      opacity: 0;
      cursor: inherit;
    }

    /* One fill travels between the choices. Without anchor positioning, each
       choice draws its own with the rules above. */
    @supports (anchor-scope: --hds-segment) {
      hds-segmented-control:has(> label > :checked)::before {
        content: "";
        position: absolute;
        z-index: -1;
        position-anchor: --hds-segment;
        inset-block: anchor(self-start) anchor(self-end);
        inset-inline: anchor(self-start) anchor(self-end);
        border-radius: var(--hds-radius-full);
        background: var(--hds-color-accent-strong);
        box-shadow: var(--hds-shadow-sm);
      }

      hds-segmented-control > label:has(:checked) {
        background: transparent;
        anchor-name: --hds-segment;
      }

      /* A faded choice would show a full-strength fill behind it. */
      hds-segmented-control:has(> label > :checked:disabled)::before {
        opacity: 0.55;
      }
    }

    @media (hover: hover) {
      hds-segmented-control > label:hover:not(:has(:checked, :disabled)) {
        background: color-mix(in oklab, currentColor 8%, transparent);
      }
    }

    @media (prefers-reduced-motion: no-preference) {
      hds-segmented-control > label {
        transition-property: background-color, color;
        transition-duration: var(--hds-duration-normal);
        transition-timing-function: var(--hds-ease-out);
      }

      hds-segmented-control::before {
        transition: inset var(--hds-duration-slow) var(--hds-ease-settle);
      }
    }

    @media (forced-colors: active) {
      hds-segmented-control {
        border-color: ButtonText;
      }

      hds-segmented-control::before {
        content: none !important;
      }

      hds-segmented-control > label:has(:checked) {
        forced-color-adjust: none;
        background: Highlight;
        color: HighlightText;
      }

      hds-segmented-control > label:has(:disabled) {
        color: GrayText;
        opacity: 1;
      }
    }
`;
