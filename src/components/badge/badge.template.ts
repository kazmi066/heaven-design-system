export const css = (): string => `
  <style>
    :host {
      --_bg: var(--hds-color-primary);
      --_fg: var(--hds-color-surface);
      display: inline-block;
      max-inline-size: 100%;
    }

    :host([hidden]) {
      display: none;
    }

    :host([variant="secondary"]) {
      --_bg: var(--hds-color-neutral-soft);
      --_fg: var(--hds-color-text-on-neutral-soft);
    }

    :host([variant="accent"]) {
      --_bg: var(--hds-color-accent-soft);
      --_fg: var(--hds-color-text-on-accent-soft);
    }

    :host([variant="success"]) {
      --_bg: var(--hds-color-success-soft);
      --_fg: var(--hds-color-text-on-success-soft);
    }

    :host([variant="danger"]) {
      --_bg: var(--hds-color-danger-soft);
      --_fg: var(--hds-color-text-on-danger-soft);
    }

    :host([variant="warning"]) {
      --_bg: var(--hds-color-warning-soft);
      --_fg: var(--hds-color-text-on-warning-soft);
    }

    :host([variant="info"]) {
      --_bg: var(--hds-color-info-soft);
      --_fg: var(--hds-color-text-on-info-soft);
    }

    .hds-badge {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: var(--hds-space-2xs);
      box-sizing: border-box;
      max-inline-size: 100%;
      border: 1px var(--hds-border-style-solid)
        color-mix(in oklab, currentColor 20%, transparent);
      border-radius: var(--hds-radius-full);
      padding-block: 0.125rem;
      padding-inline: var(--hds-space-xs);
      background: var(--_bg);
      color: var(--_fg);
      font-family: var(--hds-font-family);
      font-size: var(--hds-font-size-xs);
      font-variant-numeric: tabular-nums;
      font-weight: var(--hds-font-weight-medium);
      line-height: var(--hds-line-height-normal);
      overflow-wrap: anywhere;
      text-wrap: balance;
    }

    :host([dot]) .hds-badge::before {
      content: "";
      flex: none;
      inline-size: 0.4375rem;
      block-size: 0.4375rem;
      border-radius: var(--hds-radius-full);
      background: currentColor;
    }

    @media (prefers-reduced-motion: no-preference) {
      .hds-badge {
        transition-property: background-color, border-color, color;
        transition-duration: var(--hds-duration-normal);
        transition-timing-function: var(--hds-ease-out);
      }
    }

    @media (forced-colors: active) {
      .hds-badge {
        border-color: CanvasText;
      }

      :host([dot]) .hds-badge::before {
        forced-color-adjust: none;
        background: CanvasText;
      }
    }
  </style>
`;

export const html = (): string => `
  <span class="hds-badge">
    <slot></slot>
  </span>
`;

const Template = {
  render(): string {
    return `
      ${css()}
      ${html()}
    `;
  },
};

export default Template;
