const ARROW_MASK =
  "url('data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 24 24%22 fill=%22none%22 stroke=%22%23000%22 stroke-width=%222.25%22 stroke-linecap=%22round%22 stroke-linejoin=%22round%22%3E%3Cpath d=%22M5 12h14m-6-6 6 6-6 6%22/%3E%3C/svg%3E')";

const NEW_TAB_MASK =
  "url('data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 24 24%22 fill=%22none%22 stroke=%22%23000%22 stroke-width=%222.25%22 stroke-linecap=%22round%22 stroke-linejoin=%22round%22%3E%3Cpath d=%22M7 17 17 7M8 7h9v9%22/%3E%3C/svg%3E')";

export const cssText = (): string => `
    hds-link > a {
      --_line: currentColor;
      border-radius: var(--hds-radius-sm);
      color: var(--hds-color-text-accent);
      text-decoration: underline;
      text-decoration-color: var(--_line);
      text-decoration-thickness: 1px;
      text-underline-offset: 0.2em;

      &:focus-visible {
        outline: 2px solid var(--hds-color-focus);
        outline-offset: 2px;
      }
    }

    hds-link[variant="quiet"] > a {
      --_line: var(--hds-color-border-control);
      color: inherit;
    }

    hds-link[arrow] > a {
      display: inline-flex;
      align-items: center;
      min-block-size: 1.5rem;
      font-weight: var(--hds-font-weight-semibold);
    }

    hds-link[arrow] > a::after,
    hds-link > a[target="_blank"]::after {
      content: "";
      display: inline-block;
      flex: none;
      inline-size: 1em;
      block-size: 1em;
      margin-inline-start: 0.25em;
      background: currentColor;
      mask: ${ARROW_MASK} center / contain no-repeat;
    }

    hds-link[arrow]:dir(rtl) > a:not([target="_blank"])::after {
      scale: -1 1;
    }

    /* Some browsers skip alternative text on an empty string. */
    hds-link > a[target="_blank"]::after {
      content: "\\a0" / var(--_new-tab-label, " (opens in a new tab)");
      mask-image: ${NEW_TAB_MASK};
      vertical-align: -0.125em;
    }

    @media (hover: hover) {
      hds-link > a:hover {
        --_line: currentColor;
        text-decoration-thickness: 2px;
      }
    }

    @media (pointer: coarse) {
      hds-link[arrow] > a {
        min-block-size: 2.75rem;
      }
    }

    @media (prefers-reduced-motion: no-preference) {
      hds-link > a {
        transition: text-decoration-color var(--hds-duration-normal)
          var(--hds-ease-out);
      }

      hds-link[arrow] > a::after {
        transition: translate var(--hds-duration-normal) var(--hds-ease-out);
      }
    }

    @media (hover: hover) and (prefers-reduced-motion: no-preference) {
      hds-link[arrow] > a:not([target="_blank"]):hover::after {
        translate: 0.1875rem 0;
      }

      hds-link[arrow]:dir(rtl) > a:not([target="_blank"]):hover::after {
        translate: -0.1875rem 0;
      }
    }

    @media (forced-colors: active) {
      hds-link > a::after {
        forced-color-adjust: none;
        background: LinkText;
      }
    }
`;
