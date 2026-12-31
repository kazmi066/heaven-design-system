/** The label, box, and native control of a field people type into. */
export const fieldBoxStyles = (block: string): string => `
    .${block}__label {
      color: var(--hds-color-text);
      font-size: var(--hds-font-size-sm);
      font-weight: var(--hds-font-weight-semibold);
      line-height: var(--hds-line-height-normal);
    }

    :host([required]) .${block}__label::after {
      content: " *" / "";
      color: var(--hds-color-text-danger);
    }

    .${block}__field {
      display: flex;
      align-items: center;
      gap: var(--hds-space-xs);
      box-sizing: border-box;
      inline-size: 100%;
      min-inline-size: 0;
      min-block-size: 2.75rem;
      border: 1px var(--hds-border-style-solid) var(--hds-color-border-control);
      border-radius: var(--hds-radius-lg);
      padding-inline: var(--hds-space-sm);
      background: var(--hds-color-surface);
      color: var(--hds-color-text);
      box-shadow: var(--hds-shadow-sm);

      &:has(.${block}__control:focus-visible) {
        border-color: var(--hds-color-focus);
        outline: 2px solid var(--hds-color-focus);
        outline-offset: -1px;
        box-shadow: 0 0 0 5px
          color-mix(in oklab, var(--hds-color-focus) 22%, transparent);
      }

      &:has(.${block}__control[aria-invalid="true"]) {
        border-color: var(--hds-color-text-danger);
      }

      &:has(.${block}__control[aria-invalid="true"]:focus-visible) {
        outline-color: var(--hds-color-text-danger);
        box-shadow: 0 0 0 5px
          color-mix(in oklab, var(--hds-color-text-danger) 22%, transparent);
      }

      &:has(.${block}__control:read-only) {
        background: var(--hds-color-neutral-soft);
      }

      &:has(.${block}__control:disabled) {
        background: var(--hds-color-surface-hover);
        color: var(--hds-color-text-weak);
        box-shadow: none;
        cursor: not-allowed;
        opacity: 0.6;
      }
    }

    .${block}__control {
      flex: 1 1 auto;
      box-sizing: border-box;
      inline-size: 100%;
      min-inline-size: 0;
      min-block-size: calc(2.75rem - 2px);
      margin: 0;
      border: 0;
      padding-block: var(--hds-space-xs);
      padding-inline: 0;
      background: transparent;
      color: inherit;
      font: inherit;
      /* Never below 16px, so iOS does not zoom the page on focus. */
      font-size: max(1rem, 1em);
      line-height: var(--hds-line-height-normal);
      outline: none;

      &::placeholder {
        color: var(--hds-color-text-weak);
        opacity: 1;
      }

      &:disabled {
        cursor: not-allowed;
      }
    }

    .${block}__label:empty {
      display: none;
    }

    @media (hover: hover) {
      .${block}__field:has(.${block}__control:not(:disabled)):hover {
        border-color: var(--hds-color-text);
      }

      .${block}__field:has(
          .${block}__control:not(:disabled, :read-only, :focus-visible)
        ):hover {
        background: var(--hds-color-surface-hover);
      }
    }

    @media (prefers-reduced-motion: no-preference) {
      .${block}__field {
        transition-property: background-color, border-color, box-shadow;
        transition-duration: var(--hds-duration-normal);
        transition-timing-function: var(--hds-ease-out);
      }
    }

    @media (forced-colors: active) {
      .${block}__field:has(.${block}__control:disabled) {
        border-color: GrayText;
        color: GrayText;
        opacity: 1;
      }
    }
`;
