/** Added after the dialog styles, and only changes where the dialog sits. */
export const cssText = (): string => `
    .hds-dialog {
      --_from: 100% 0;
      inline-size: min(26rem, 100% - 2.5rem);
      block-size: 100%;
      max-block-size: none;
      margin-block: 0;
      margin-inline: auto 0;
      border-block-width: 0;
      border-inline-end-width: 0;
      border-start-end-radius: 0;
      border-end-end-radius: 0;

      &:dir(rtl) {
        --_from: -100% 0;
      }
    }

    :host([side="start"]) .hds-dialog {
      --_from: -100% 0;
      margin-inline: 0 auto;
      border-inline-width: 0 1px;
      border-radius: 0;
      border-start-end-radius: var(--hds-radius-3xl);
      border-end-end-radius: var(--hds-radius-3xl);

      &:dir(rtl) {
        --_from: 100% 0;
      }
    }

    :host([side="bottom"]) .hds-dialog {
      --_from: 0 100%;
      inline-size: 100%;
      block-size: fit-content;
      max-block-size: calc(100% - 2.5rem);
      margin-block: auto 0;
      margin-inline: 0;
      border-width: 1px 0 0;
      border-radius: var(--hds-radius-3xl) var(--hds-radius-3xl) 0 0;
    }

    @media (prefers-reduced-motion: no-preference) {
      .hds-dialog {
        opacity: 1;
        scale: 1;
        translate: var(--_from);

        &[open] {
          translate: 0 0;

          @starting-style {
            opacity: 1;
            scale: 1;
            translate: var(--_from);
          }
        }
      }
    }
`;
