/**
 * Places a popover under the first child of `host` and animates it. The host
 * sets `anchor-scope`, its first child `anchor-name`, both to `--{host}`, and
 * the popover sets `--_gap`.
 */
export const floatingPanelStyles = (host: string): string => `
    /* The self keywords follow the direction of the panel, not of the page. */
    @supports (position-area: self-block-end span-self-inline-end) {
      ${host} > [popover] {
        inset: auto;
        margin-block: var(--_gap);
        margin-inline: 0;
        position-anchor: --${host};
        position-area: self-block-end span-self-inline-end;
        position-try-fallbacks:
          flip-block,
          flip-inline,
          flip-block flip-inline,
          --${host}-below,
          --${host}-above,
          --${host}-cover;
      }
    }

    /* Without anchor positioning the panel docks to the bottom of the screen. */
    @supports not (position-area: self-block-end span-self-inline-end) {
      ${host} > [popover] {
        margin-block-end: var(--hds-space-md);
      }
    }

    /* When the whole panel fits on neither side, at high zoom for example, it
       scrolls beside the trigger, or over it when there is no room left. */
    @position-try --${host}-below {
      position-area: self-block-end span-all;
      min-block-size: 8rem;
      max-block-size: calc(100% - 2 * var(--_gap));
    }

    @position-try --${host}-above {
      position-area: self-block-start span-all;
      min-block-size: 8rem;
      max-block-size: calc(100% - 2 * var(--_gap));
    }

    @position-try --${host}-cover {
      position-area: span-all;
      max-block-size: calc(100% - 2 * var(--_gap));
    }

    @media (prefers-reduced-motion: no-preference) {
      ${host} > [popover] {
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
    }
`;
