export const propertyCssText = (): string => `
    @property --_fade-start {
      syntax: "<length>";
      inherits: false;
      initial-value: 0px;
    }

    @property --_fade-end {
      syntax: "<length>";
      inherits: false;
      initial-value: 0px;
    }
`;

export const cssText = (): string => `
    hds-tabs {
      display: grid;
      grid-template-columns: minmax(0, 1fr);
      align-content: start;
      inline-size: 100%;
      min-inline-size: 0;
      box-sizing: border-box;
      color: var(--hds-color-text);
      font-family: var(--hds-font-family);
      font-size: var(--hds-font-size-base);
      line-height: var(--hds-line-height-normal);
    }

    hds-tabs[hidden] {
      display: none;
    }

    hds-tabs > [role="tablist"] {
      --_fade-size: 2.5rem;
      --_fade-dir: right;
      --_fade-start-pos: 0;
      --_fade-end-pos: 100%;
      grid-area: 1 / 1;
      position: relative;
      isolation: isolate;
      display: flex;
      gap: var(--hds-space-2xs);
      box-sizing: border-box;
      margin-block: 0 var(--hds-space-md);
      margin-inline: 0;
      padding: 0;
      border-block-end: 1px var(--hds-border-style-solid)
        var(--hds-color-border-strong);
      overflow-x: auto;
      overscroll-behavior-inline: contain;
      scrollbar-width: none;
      scroll-snap-type: inline proximity;
      scroll-padding-inline: var(--_fade-size);
      mask:
        linear-gradient(black, black) no-clip subtract,
        linear-gradient(to var(--_fade-dir), black, transparent)
          var(--_fade-start-pos) 0 / var(--_fade-start) 100% no-repeat no-clip,
        linear-gradient(to var(--_fade-dir), transparent, black)
          var(--_fade-end-pos) 0 / var(--_fade-end) 100% no-repeat no-clip;
      animation:
        hds-tabs-fade-start linear both,
        hds-tabs-fade-end linear both;
      animation-timeline: scroll(self inline);
      animation-range:
        0 var(--_fade-size),
        calc(100% - var(--_fade-size)) 100%;

      &::-webkit-scrollbar {
        display: none;
      }

      &:dir(rtl) {
        --_fade-dir: left;
        --_fade-start-pos: 100%;
        --_fade-end-pos: 0;
      }
    }

    @keyframes hds-tabs-fade-start {
      to {
        --_fade-start: var(--_fade-size);
      }
    }

    @keyframes hds-tabs-fade-end {
      from {
        --_fade-end: var(--_fade-size);
      }
    }

    hds-tabs > [role="tablist"] > [role="tab"] {
      position: relative;
      flex: none;
      display: inline-flex;
      align-items: center;
      gap: var(--hds-space-xs);
      box-sizing: border-box;
      min-block-size: 2.75rem;
      margin: 0;
      border: 1px var(--hds-border-style-solid) transparent;
      border-start-start-radius: var(--hds-radius-lg);
      border-start-end-radius: var(--hds-radius-lg);
      padding-block: var(--hds-space-xs);
      padding-inline: var(--hds-space-md);
      background: transparent;
      color: var(--hds-color-text-weak);
      font: inherit;
      font-weight: var(--hds-font-weight-medium);
      white-space: nowrap;
      scroll-snap-align: start;
      cursor: pointer;

      &::after {
        content: "";
        position: absolute;
        inset-block-end: -1px;
        inset-inline: 0;
        border-block-end: 3px var(--hds-border-style-solid)
          var(--hds-color-text-accent);
        border-radius: var(--hds-radius-full);
        opacity: 0;
        scale: 0 1;
      }

      &[aria-selected="true"] {
        color: var(--hds-color-text-accent);

        &::after {
          opacity: 1;
          scale: 1;
        }
      }

      &:focus-visible {
        outline: 2px solid var(--hds-color-focus);
        outline-offset: -4px;
      }

      &:disabled {
        opacity: 0.55;
        cursor: not-allowed;
      }
    }

    @media (hover: hover) {
      hds-tabs
        > [role="tablist"]
        > [role="tab"]:hover:not(:disabled, [aria-selected="true"]) {
        background-color: color-mix(in oklab, currentColor 8%, transparent);
        color: var(--hds-color-text);
      }
    }

    hds-tabs[variant="pills"] > [role="tablist"] {
      gap: var(--hds-space-2xs);
      inline-size: fit-content;
      max-inline-size: 100%;
      padding: var(--hds-space-2xs);
      border: 1px var(--hds-border-style-solid) transparent;
      border-radius: var(--hds-radius-full);
      background: var(--hds-color-neutral-soft);
      scroll-padding-inline: var(--_fade-size);
    }

    hds-tabs[variant="pills"] > [role="tablist"] > [role="tab"] {
      border-radius: var(--hds-radius-full);
      padding-inline: var(--hds-space-md);
      color: var(--hds-color-text-on-neutral-soft);

      &::after {
        content: none;
      }

      &[aria-selected="true"] {
        background: var(--hds-color-accent-strong);
        color: var(--hds-color-text-on-strong);
      }

      /* Outside the fill, and inside the padding that the scroller clips to. */
      &:focus-visible {
        outline-offset: 1px;
      }
    }

    /* One indicator travels between tabs. Without anchor positioning, each
       tab draws its own indicator with the rules above. */
    @supports (anchor-scope: --hds-tab) {
      hds-tabs > [role="tablist"] {
        anchor-scope: --hds-tab;

        &::before {
          content: "";
          position: absolute;
          z-index: -1;
          position-anchor: --hds-tab;
          inset-block: auto anchor(self-end);
          inset-inline: anchor(self-start) anchor(self-end);
          border-block-end: 3px var(--hds-border-style-solid)
            var(--hds-color-text-accent);
          border-radius: var(--hds-radius-full);
          pointer-events: none;
        }

        & > [role="tab"][aria-selected="true"] {
          anchor-name: --hds-tab;
        }

        & > [role="tab"]::after {
          content: none;
        }
      }

      hds-tabs[variant="pills"] > [role="tablist"] {
        &::before {
          inset-block: anchor(self-start) anchor(self-end);
          border: 1px var(--hds-border-style-solid) transparent;
          background: var(--hds-color-accent-strong);
          box-shadow: var(--hds-shadow-sm);
        }

        & > [role="tab"][aria-selected="true"] {
          background: transparent;
        }
      }
    }

    /* Panels share one grid cell. A hidden="until-found" panel still has a
       box, so the panel itself takes no padding, border, or background. */
    hds-tabs > [role="tabpanel"] {
      grid-area: 2 / 1;
      align-self: start;
      min-inline-size: 0;
      border-radius: var(--hds-radius-lg);

      /* Hidden panels overlap the selected one, so keep them out of the
         way of clicks. */
      &[hidden] {
        pointer-events: none;
      }

      &:focus-visible {
        outline: 2px solid var(--hds-color-focus);
        outline-offset: 4px;
      }

      & > :first-child {
        margin-block-start: 0;
      }

      & > :last-child {
        margin-block-end: 0;
      }
    }

    @media (prefers-reduced-motion: no-preference) {
      hds-tabs > [role="tablist"]::before {
        transition: inset var(--hds-duration-slow) var(--hds-ease-settle);
      }

      hds-tabs > [role="tablist"] > [role="tab"] {
        transition-property:
          color, background-color, border-color, box-shadow, scale;
        transition-duration: var(--hds-duration-normal);
        transition-timing-function: var(--hds-ease-out);

        &::after {
          transition-property: scale, opacity;
          transition-duration: var(--hds-duration-slow);
          transition-timing-function: var(--hds-ease-out);
        }

        &:active:not(:disabled) {
          scale: 0.97;
        }
      }
    }

    @media (forced-colors: active) {
      hds-tabs > [role="tablist"] > [role="tab"][aria-selected="true"] {
        border-color: Highlight;
        color: Highlight;
      }

      hds-tabs > [role="tablist"]::before,
      hds-tabs > [role="tablist"] > [role="tab"]::after {
        border-color: Highlight;
      }

      hds-tabs[variant="pills"]
        > [role="tablist"]
        > [role="tab"][aria-selected="true"] {
        forced-color-adjust: none;
        background: Highlight;
        color: HighlightText;
      }

      hds-tabs > [role="tablist"] > [role="tab"]:disabled {
        color: GrayText;
        opacity: 1;
      }
    }
`;

export const css = (): string => `
  <style id="hds-tabs-styles">
${propertyCssText()}
${cssText()}
  </style>
`;
