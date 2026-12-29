import { find, setStringAttribute } from "../shared/field.js";
import type { AlertState } from "./alert.types.js";

const icon = (path: string): string =>
  `url("data:image/svg+xml,${encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20"><path fill-rule="evenodd" d="${path}"/></svg>`,
  )}")`;

const ICONS = {
  info: "M18 10a8 8 0 1 1-16 0 8 8 0 0 1 16 0Zm-7-4a1 1 0 1 1-2 0 1 1 0 0 1 2 0ZM9 9a.75.75 0 0 0 0 1.5h.253a.25.25 0 0 1 .244.304l-.459 2.066A1.75 1.75 0 0 0 10.747 15H11a.75.75 0 0 0 0-1.5h-.253a.25.25 0 0 1-.244-.304l.459-2.066A1.75 1.75 0 0 0 9.253 9H9Z",
  success:
    "M10 18a8 8 0 1 0 0-16 8 8 0 0 0 0 16Zm3.857-9.809a.75.75 0 0 0-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 1 0-1.06 1.061l2.5 2.5a.75.75 0 0 0 1.137-.089l4-5.5Z",
  warning:
    "M8.485 2.495c.673-1.167 2.357-1.167 3.03 0l6.28 10.875c.673 1.167-.17 2.625-1.516 2.625H3.72c-1.347 0-2.189-1.458-1.515-2.625L8.485 2.495ZM10 5a.75.75 0 0 1 .75.75v3.5a.75.75 0 0 1-1.5 0v-3.5A.75.75 0 0 1 10 5Zm0 9a1 1 0 1 0 0-2 1 1 0 0 0 0 2Z",
  danger:
    "M10 18a8 8 0 1 0 0-16 8 8 0 0 0 0 16ZM9 6a1 1 0 1 1 2 0v4a1 1 0 1 1-2 0V6Zm1 9a1.25 1.25 0 1 0 0-2.5A1.25 1.25 0 0 0 10 15Z",
};

const CLOSE_ICON =
  "url('data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 20 20%22 fill=%22none%22 stroke=%22%23000%22 stroke-width=%222%22 stroke-linecap=%22round%22%3E%3Cpath d=%22M5 5l10 10M15 5 5 15%22/%3E%3C/svg%3E')";

export const css = (): string => `
  <style>
    :host {
      --_bg: var(--hds-color-info-soft);
      --_fg: var(--hds-color-text-on-info-soft);
      --_tile: var(--hds-color-info-strong);
      --_icon: ${icon(ICONS.info)};
      --_tile-size: 2rem;
      display: block;
    }

    :host([hidden]) {
      display: none;
    }

    :host(:focus) {
      outline: none;
    }

    :host(:focus-visible) .hds-alert,
    :host([tabindex="-1"]:focus) .hds-alert {
      outline: 2px solid var(--hds-color-focus);
      outline-offset: 2px;
    }

    :host([variant="success"]) {
      --_bg: var(--hds-color-success-soft);
      --_fg: var(--hds-color-text-on-success-soft);
      --_tile: var(--hds-color-success-strong);
      --_icon: ${icon(ICONS.success)};
    }

    :host([variant="warning"]) {
      --_bg: var(--hds-color-warning-soft);
      --_fg: var(--hds-color-text-on-warning-soft);
      --_tile: var(--hds-color-warning-strong);
      --_icon: ${icon(ICONS.warning)};
    }

    :host([variant="danger"]) {
      --_bg: var(--hds-color-danger-soft);
      --_fg: var(--hds-color-text-on-danger-soft);
      --_tile: var(--hds-color-danger-strong);
      --_icon: ${icon(ICONS.danger)};
    }

    .hds-alert {
      position: relative;
      display: grid;
      grid-template-columns: auto minmax(0, 1fr) auto;
      gap: var(--hds-space-sm);
      box-sizing: border-box;
      inline-size: 100%;
      border: 1px var(--hds-border-style-solid) transparent;
      border-radius: var(--hds-radius-xl);
      padding: var(--hds-space-md);
      background: var(--_bg);
      color: var(--_fg);
      font-family: var(--hds-font-family);
      font-size: var(--hds-font-size-sm);
      line-height: var(--hds-line-height-normal);
    }

    .hds-alert__icon {
      display: grid;
      place-items: center;
      inline-size: var(--_tile-size);
      block-size: var(--_tile-size);
      border-radius: var(--hds-radius-md);
      background: var(--_tile);

      &::before {
        content: "";
        inline-size: 1.25rem;
        block-size: 1.25rem;
        background: var(--hds-color-text-on-strong);
        mask: var(--_icon) center / contain no-repeat;
      }
    }

    .hds-alert__content {
      display: flex;
      flex-direction: column;
      gap: var(--hds-space-2xs);
      padding-block-start: max(0px, (var(--_tile-size) - 1lh) / 2);
      min-inline-size: 0;
    }

    .hds-alert__content ::slotted(*) {
      margin: 0;
    }

    .hds-alert__content ::slotted(:is(h2, h3, h4, h5, h6)) {
      font-size: var(--hds-font-size-base);
      font-weight: var(--hds-font-weight-semibold);
      line-height: var(--hds-line-height-snug);
    }

    .hds-alert__content ::slotted(a) {
      color: inherit;
      text-decoration: underline;
      text-underline-offset: 0.2em;
      border-radius: var(--hds-radius-sm);
    }

    .hds-alert__content ::slotted(a:focus-visible) {
      outline: 2px solid var(--hds-color-focus);
      outline-offset: 2px;
    }

    .hds-alert__close {
      display: inline-grid;
      place-items: center;
      flex: none;
      align-self: start;
      inline-size: 2.75rem;
      block-size: 2.75rem;
      margin-block: calc((var(--_tile-size) - 2.75rem) / 2);
      margin-inline-end: calc(var(--hds-space-xs) * -1);
      border: 1px var(--hds-border-style-solid) transparent;
      border-radius: var(--hds-radius-full);
      padding: 0;
      background: transparent;
      color: inherit;
      cursor: pointer;

      &::before {
        content: "";
        inline-size: 1rem;
        block-size: 1rem;
        background: currentColor;
        mask: ${CLOSE_ICON} center / contain no-repeat;
      }

      &:focus-visible {
        outline: 2px solid var(--hds-color-focus);
        outline-offset: 2px;
      }
    }

    .hds-alert__close[hidden] {
      display: none;
    }

    .hds-alert__label {
      position: absolute;
      inline-size: 1px;
      block-size: 1px;
      overflow: hidden;
      clip-path: inset(50%);
      white-space: nowrap;
    }

    .hds-alert__label [data-variant] {
      display: none;
    }

    :host(:not([variant="success"], [variant="warning"], [variant="danger"]))
      [data-variant="info"],
    :host([variant="success"]) [data-variant="success"],
    :host([variant="warning"]) [data-variant="warning"],
    :host([variant="danger"]) [data-variant="danger"] {
      display: inline;
    }

    @media (hover: hover) {
      .hds-alert__close:hover {
        background: color-mix(in oklab, currentColor 12%, transparent);
      }
    }

    @media (prefers-reduced-motion: no-preference) {
      .hds-alert__close {
        transition-property: background-color, scale;
        transition-duration: var(--hds-duration-normal);
        transition-timing-function: var(--hds-ease-out);

        &:active {
          scale: 0.94;
        }
      }
    }

    @media (forced-colors: active) {
      .hds-alert {
        border-color: CanvasText;
      }

      .hds-alert__icon {
        forced-color-adjust: none;
        background: Canvas;
      }

      .hds-alert__icon::before,
      .hds-alert__close::before {
        forced-color-adjust: none;
        background: CanvasText;
      }

      .hds-alert__close {
        border-color: ButtonText;
      }
    }
  </style>
`;

export const html = (): string => `
  <div class="hds-alert">
    <span class="hds-alert__icon" aria-hidden="true"></span>
    <div class="hds-alert__content">
      <span class="hds-alert__label">
        <slot name="label">
          <span data-variant="info">Information: </span>
          <span data-variant="success">Success: </span>
          <span data-variant="warning">Warning: </span>
          <span data-variant="danger">Error: </span>
        </slot>
      </span>
      <slot></slot>
    </div>
    <button
      class="hds-alert__close"
      type="button"
      data-close
      aria-label="Dismiss"
      hidden
    ></button>
  </div>
`;

const Template = {
  render(): string {
    return `
      ${css()}
      ${html()}
    `;
  },

  update(root: ShadowRoot, state: AlertState): void {
    const close = find<HTMLButtonElement>(root, "[data-close]");

    close.hidden = !state.dismissible;
    setStringAttribute(close, "aria-label", state.closeLabel);
  },
};

export default Template;
