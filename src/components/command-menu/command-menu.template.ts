const SEARCH_MASK =
  "url('data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 24 24%22 fill=%22none%22 stroke=%22%23000%22 stroke-width=%222%22 stroke-linecap=%22round%22%3E%3Ccircle cx=%2211%22 cy=%2211%22 r=%227%22/%3E%3Cpath d=%22m20 20-4-4%22/%3E%3C/svg%3E')";

/** Added after the dialog styles. */
export const shadowCssText = (): string => `
    .hds-dialog {
      gap: 0;
      block-size: min(28rem, 100% - 2 * var(--hds-space-md));
      margin-block-start: max(var(--hds-space-md), 12dvb);
      padding: 0;
    }

    .hds-dialog__header {
      align-items: center;
      gap: var(--hds-space-xs);
      border-block-end: 1px var(--hds-border-style-solid)
        var(--hds-color-border);
      padding-block: var(--hds-space-2xs);
      padding-inline: var(--hds-space-md) var(--hds-space-xs);

      &::before {
        content: "";
        flex: none;
        inline-size: 1.25rem;
        block-size: 1.25rem;
        background: var(--hds-color-text-weak);
        mask: ${SEARCH_MASK} center / contain no-repeat;
      }

      &:has(:focus-visible:not(.hds-dialog__close)) {
        border-block-end-color: var(--hds-color-focus);
        box-shadow: 0 1px 0 var(--hds-color-focus);
      }
    }

    .hds-dialog__heading,
    .hds-command-menu__status {
      position: absolute;
      inline-size: 1px;
      block-size: 1px;
      overflow: hidden;
      clip-path: inset(50%);
      white-space: nowrap;
    }

    .hds-dialog__close {
      margin: 0;
    }

    .hds-command-menu__input {
      flex: 1;
      box-sizing: border-box;
      min-inline-size: 0;
      min-block-size: 2.75rem;
      margin: 0;
      border: 0;
      padding: 0;
      background: transparent;
      color: var(--hds-color-text);
      font: inherit;
      /* Never below 16px, so iOS does not zoom the page on focus. */
      font-size: max(1rem, 1em);
      outline: none;

      &::placeholder {
        color: var(--hds-color-text-weak);
        opacity: 1;
      }
    }

    .hds-dialog__body {
      padding: var(--hds-space-xs);
      color: var(--hds-color-text);
    }

    .hds-command-menu__empty {
      margin: 0;
      padding: var(--hds-space-sm);
      color: var(--hds-color-text-weak);
    }

    .hds-command-menu__empty[hidden] {
      display: none;
    }

    @media (forced-colors: active) {
      .hds-dialog__header::before {
        forced-color-adjust: none;
        background: CanvasText;
      }
    }
`;

export const cssText = (): string => `
    hds-command-menu [role="group"]::before {
      content: attr(aria-label) / "";
      display: block;
      padding-block: var(--hds-space-xs) var(--hds-space-2xs);
      padding-inline: var(--hds-space-sm);
      color: var(--hds-color-text-weak);
      font-size: var(--hds-font-size-sm);
      font-weight: var(--hds-font-weight-medium);
    }

    hds-command-menu [role="option"] {
      display: flex;
      align-items: center;
      gap: var(--hds-space-sm);
      box-sizing: border-box;
      inline-size: 100%;
      min-block-size: 2.75rem;
      margin: 0;
      border: 0;
      border-radius: var(--hds-radius-xl);
      padding-block: var(--hds-space-xs);
      padding-inline: var(--hds-space-sm);
      background: transparent;
      color: inherit;
      font: inherit;
      line-height: var(--hds-line-height-snug);
      text-align: start;
      text-decoration: none;
      overflow-wrap: anywhere;
      cursor: pointer;

      &[data-active] {
        outline: 2px solid var(--hds-color-focus);
        outline-offset: -2px;
        background: var(--hds-color-neutral-soft);
      }

      &:disabled {
        opacity: 0.55;
        cursor: not-allowed;
      }

      & > svg {
        flex: none;
        inline-size: 1.25rem;
        block-size: 1.25rem;
      }
    }

    hds-command-menu :is([role="option"], [role="group"])[hidden] {
      display: none;
    }

    @media (hover: hover) {
      hds-command-menu [role="option"]:hover:not(:disabled) {
        background: var(--hds-color-neutral-soft);
      }
    }

    @media (forced-colors: active) {
      hds-command-menu [role="option"]:disabled {
        color: GrayText;
        opacity: 1;
      }
    }
`;

export const html = (): string => `
  <input
    class="hds-command-menu__input"
    type="text"
    inputmode="search"
    role="combobox"
    aria-autocomplete="list"
    aria-controls="list"
    aria-expanded="true"
    aria-labelledby="heading"
    autocomplete="off"
    autocapitalize="none"
    autocorrect="off"
    spellcheck="false"
    enterkeyhint="go"
    autofocus
  />
  <div id="list" role="listbox" aria-labelledby="heading"></div>
  <p class="hds-command-menu__empty" hidden></p>
  <span class="hds-command-menu__status" role="status"></span>
`;
