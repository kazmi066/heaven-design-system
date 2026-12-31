export const css = (): string => `
  <style>
    :host {
      display: contents;
    }

    .hds-toast {
      inset-block: auto 0;
      inset-inline: auto 0;
      box-sizing: border-box;
      flex-direction: column;
      gap: var(--hds-space-xs);
      inline-size: min(26rem, 100%);
      max-inline-size: none;
      max-block-size: 100%;
      margin: 0;
      border: 0;
      padding: var(--hds-space-md);
      background: transparent;
      overflow-y: auto;
      overscroll-behavior: contain;
      /* The space between messages must not block the page under it. */
      pointer-events: none;

      &:popover-open {
        display: flex;
      }
    }

    .hds-toast__item {
      flex: none;
      border-radius: var(--hds-radius-xl);
      box-shadow: var(--hds-shadow-lg);
      pointer-events: auto;
    }

    .hds-toast__text {
      margin: 0;
      font-weight: var(--hds-font-weight-medium);
    }

    .hds-toast__action {
      justify-self: start;
      align-self: flex-start;
      margin-block-start: var(--hds-space-xs);
    }

    .hds-toast__status {
      position: absolute;
      inline-size: 1px;
      block-size: 1px;
      overflow: hidden;
      clip-path: inset(50%);
      white-space: nowrap;
    }

    @media (prefers-reduced-motion: no-preference) {
      .hds-toast__item {
        transition-property: opacity, translate;
        transition-duration: var(--hds-duration-slow);
        transition-timing-function: var(--hds-ease-out);

        @starting-style {
          opacity: 0;
          translate: 0 1rem;
        }

        &[data-leaving] {
          opacity: 0;
          translate: 0 0.5rem;
        }
      }
    }
  </style>
`;

export const html = (): string => `
  <div class="hds-toast" popover="manual" role="region" data-region></div>
  <span class="hds-toast__status" role="status" data-status></span>
`;

const Template = {
  render(): string {
    return `${css()}${html()}`;
  },
};

export default Template;
