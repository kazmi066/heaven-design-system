const SEARCH_MASK =
  "url('data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 24 24%22 fill=%22none%22 stroke=%22%23000%22 stroke-width=%222%22 stroke-linecap=%22round%22%3E%3Ccircle cx=%2211%22 cy=%2211%22 r=%227%22/%3E%3Cpath d=%22m20 20-4-4%22/%3E%3C/svg%3E')";

export const cssText = (): string => `
    hds-search {
      display: block;
      max-inline-size: 36rem;
    }

    hds-search[hidden] {
      display: none;
    }

    hds-search > form {
      display: grid;
      grid-template-columns: minmax(0, 1fr) auto;
      align-items: center;
      gap: var(--hds-space-2xs) var(--hds-space-xs);
      margin: 0;
      font-family: var(--hds-font-family);

      &::before {
        content: "";
        grid-area: 2 / 1;
        z-index: 1;
        inline-size: 1.25rem;
        block-size: 1.25rem;
        margin-inline-start: var(--hds-space-sm);
        background: var(--hds-color-text-weak);
        mask: ${SEARCH_MASK} center / contain no-repeat;
        pointer-events: none;
      }
    }

    hds-search > form > label {
      grid-area: 1 / 1 / auto / -1;
      justify-self: start;
      color: var(--hds-color-text);
      font-size: var(--hds-font-size-sm);
      font-weight: var(--hds-font-weight-semibold);
      line-height: var(--hds-line-height-normal);
    }

    hds-search > form > input {
      grid-area: 2 / 1;
      box-sizing: border-box;
      inline-size: 100%;
      min-inline-size: 0;
      min-block-size: 2.75rem;
      margin: 0;
      border: 1px var(--hds-border-style-solid) var(--hds-color-border-control);
      border-radius: var(--hds-radius-full);
      padding-block: var(--hds-space-xs);
      padding-inline: calc(var(--hds-space-sm) + 1.75rem) var(--hds-space-sm);
      background: var(--hds-color-surface);
      color: var(--hds-color-text);
      box-shadow: var(--hds-shadow-sm);
      font-family: inherit;
      /* Never below 16px, so iOS does not zoom the page on focus. */
      font-size: max(1rem, 1em);
      line-height: var(--hds-line-height-normal);
      appearance: none;

      &::placeholder {
        color: var(--hds-color-text-weak);
        opacity: 1;
      }

      &:focus-visible {
        border-color: var(--hds-color-focus);
        outline: 2px solid var(--hds-color-focus);
        outline-offset: -1px;
        box-shadow: 0 0 0 5px
          color-mix(in oklab, var(--hds-color-focus) 22%, transparent);
      }
    }

    hds-search > form > hds-button {
      grid-area: 2 / 2;
    }

    @media (hover: hover) {
      hds-search > form > input:hover {
        border-color: var(--hds-color-text);
      }
    }

    @media (prefers-reduced-motion: no-preference) {
      hds-search > form > input {
        transition-property: border-color, box-shadow;
        transition-duration: var(--hds-duration-normal);
        transition-timing-function: var(--hds-ease-out);
      }
    }

    @media (forced-colors: active) {
      hds-search > form::before {
        forced-color-adjust: none;
        background: FieldText;
      }
    }
`;
