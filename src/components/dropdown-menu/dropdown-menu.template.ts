const CHEVRON_MASK =
  "url('data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 24 24%22 fill=%22none%22 stroke=%22%23000%22 stroke-width=%222.5%22 stroke-linecap=%22round%22 stroke-linejoin=%22round%22%3E%3Cpath d=%22m6 9 6 6 6-6%22/%3E%3C/svg%3E')";

export const cssText = (): string => `
    hds-dropdown-menu {
      display: inline-block;
      anchor-scope: --hds-dropdown-menu;
    }

    hds-dropdown-menu[hidden] {
      display: none;
    }

    hds-dropdown-menu > :first-child {
      anchor-name: --hds-dropdown-menu;
    }

    .hds-dropdown-menu__chevron {
      flex: none;
      inline-size: 1em;
      block-size: 1em;
      background: currentColor;
      mask: ${CHEVRON_MASK} center / contain no-repeat;
    }

    hds-dropdown-menu > [aria-expanded="true"] > .hds-dropdown-menu__chevron {
      rotate: 180deg;
    }

    hds-dropdown-menu > [popover] {
      --_gap: var(--hds-space-2xs);
      box-sizing: border-box;
      min-inline-size: min(12rem, 100%);
      max-inline-size: min(20rem, 100%);
      max-block-size: calc(100dvb - 2 * var(--hds-space-md));
      border: 1px var(--hds-border-style-solid) var(--hds-color-border);
      border-radius: calc(var(--hds-radius-xl) + var(--hds-space-2xs));
      padding: var(--hds-space-2xs);
      background: var(--hds-color-surface);
      color: var(--hds-color-text);
      box-shadow: var(--hds-shadow-lg);
      font-family: var(--hds-font-family);
      font-size: var(--hds-font-size-sm);
      line-height: var(--hds-line-height-snug);
      overflow-y: auto;
      overscroll-behavior: contain;
      opacity: 0;

      &:popover-open {
        opacity: 1;
      }
    }

    /* The self keywords follow the direction of the menu, not of the page. */
    @supports (position-area: self-block-end span-self-inline-end) {
      hds-dropdown-menu > [popover] {
        inset: auto;
        margin-block: var(--_gap);
        margin-inline: 0;
        position-anchor: --hds-dropdown-menu;
        position-area: self-block-end span-self-inline-end;
        position-try-fallbacks:
          flip-block,
          flip-inline,
          flip-block flip-inline,
          --hds-dropdown-menu-below,
          --hds-dropdown-menu-above,
          --hds-dropdown-menu-cover;
      }
    }

    /* Without anchor positioning the menu docks to the bottom of the screen. */
    @supports not (position-area: self-block-end span-self-inline-end) {
      hds-dropdown-menu > [popover] {
        margin-block-end: var(--hds-space-md);
      }
    }

    /* When the whole menu fits on neither side, at high zoom for example, it
       scrolls beside the trigger, or over it when there is no room left. */
    @position-try --hds-dropdown-menu-below {
      position-area: self-block-end span-all;
      min-block-size: 8rem;
      max-block-size: calc(100% - 2 * var(--_gap));
    }

    @position-try --hds-dropdown-menu-above {
      position-area: self-block-start span-all;
      min-block-size: 8rem;
      max-block-size: calc(100% - 2 * var(--_gap));
    }

    @position-try --hds-dropdown-menu-cover {
      position-area: span-all;
      max-block-size: calc(100% - 2 * var(--_gap));
    }

    hds-dropdown-menu > [popover] :is(a, button) {
      display: flex;
      align-items: center;
      gap: var(--hds-space-xs);
      box-sizing: border-box;
      inline-size: 100%;
      min-block-size: 2.75rem;
      margin: 0;
      border: 1px var(--hds-border-style-solid) transparent;
      border-radius: var(--hds-radius-xl);
      padding-block: var(--hds-space-xs);
      padding-inline: var(--hds-space-sm);
      background: transparent;
      color: inherit;
      font: inherit;
      font-weight: var(--hds-font-weight-medium);
      text-align: start;
      text-decoration: none;
      overflow-wrap: anywhere;
      cursor: pointer;

      &:focus-visible {
        outline: 2px solid var(--hds-color-focus);
        outline-offset: -2px;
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

    hds-dropdown-menu > [popover] .hds-dropdown-menu__item--danger {
      color: var(--hds-color-text-danger);
    }

    hds-dropdown-menu > [popover] hr {
      block-size: 0;
      margin-block: var(--hds-space-2xs);
      margin-inline: 0;
      border: 0;
      border-block-start: 1px var(--hds-border-style-solid)
        var(--hds-color-border);
    }

    @media (hover: hover) {
      hds-dropdown-menu > [popover] :is(a, button):hover:not(:disabled) {
        background: var(--hds-color-neutral-soft);
      }

      hds-dropdown-menu
        > [popover]
        .hds-dropdown-menu__item--danger:hover:not(:disabled) {
        background: var(--hds-color-danger-soft);
        color: var(--hds-color-text-on-danger-soft);
      }
    }

    @media (prefers-reduced-motion: no-preference) {
      .hds-dropdown-menu__chevron {
        transition: rotate var(--hds-duration-normal) var(--hds-ease-out);
      }

      hds-dropdown-menu > [popover] {
        scale: 0.96;
        translate: 0 -0.25rem;
        transform-origin: top left;
        transition-property: opacity, scale, translate, display, overlay;
        transition-duration: var(--hds-duration-slow);
        transition-timing-function: var(--hds-ease-out);
        transition-behavior: allow-discrete;

        &:dir(rtl) {
          transform-origin: top right;
        }

        &:popover-open {
          scale: 1;
          translate: 0 0;

          @starting-style {
            opacity: 0;
            scale: 0.96;
            translate: 0 -0.25rem;
          }
        }
      }

      hds-dropdown-menu > [popover] :is(a, button) {
        transition-property: background-color, color, scale;
        transition-duration: var(--hds-duration-normal);
        transition-timing-function: var(--hds-ease-out);

        &:active:not(:disabled) {
          scale: 0.98;
        }
      }
    }

    @media (forced-colors: active) {
      .hds-dropdown-menu__chevron {
        forced-color-adjust: none;
        background: ButtonText;
      }

      hds-dropdown-menu > [popover] {
        border-color: CanvasText;
      }

      hds-dropdown-menu > [popover] :is(a, button) {
        border-color: Canvas;

        &:hover:not(:disabled) {
          border-color: Highlight;
        }

        &:disabled {
          color: GrayText;
          opacity: 1;
        }
      }
    }
`;
