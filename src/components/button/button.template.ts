import { find, setStringAttribute } from "../shared/field.js";
import type { ButtonState } from "./button.types.js";

export const css = (): string => `
  <style>
    :host {
      --_bg: var(--hds-color-accent-strong);
      --_fg: var(--hds-color-text-on-strong);
      --_border: transparent;
      --_shadow: var(--hds-shadow-sm);
      --_min-size: 2.75rem;
      --_padding: var(--hds-space-lg);
      --_font-size: var(--hds-font-size-sm);
      display: inline-block;
    }

    :host([hidden]) {
      display: none;
    }

    :host([variant="secondary"]) {
      --_bg: var(--hds-color-surface);
      --_bg-hover: var(--hds-color-surface-hover);
      --_fg: var(--hds-color-text);
      --_border: var(--hds-color-border-control);
    }

    :host([variant="ghost"]) {
      --_bg: transparent;
      --_bg-hover: var(--hds-color-surface-hover);
      --_fg: var(--hds-color-text);
      --_border: transparent;
      --_shadow: none;
    }

    :host([variant="success"]) {
      --_bg: var(--hds-color-success-strong);
    }

    :host(:is([variant="danger"], [variant="error"])) {
      --_bg: var(--hds-color-danger-strong);
    }

    :host([variant="info"]) {
      --_bg: var(--hds-color-info-strong);
    }

    :host([variant="warning"]) {
      --_bg: var(--hds-color-warning-strong);
    }

    :host([size="s"]) {
      --_min-size: 2.25rem;
      --_padding: var(--hds-space-md);
    }

    :host([size="l"]) {
      --_min-size: 3.25rem;
      --_padding: var(--hds-space-xl);
      --_font-size: var(--hds-font-size-base);
    }

    .hds-button {
      display: inline-grid;
      grid-template-areas: "stack";
      place-items: center;
      box-sizing: border-box;
      min-inline-size: var(--_min-size);
      min-block-size: var(--_min-size);
      margin: 0;
      border: 1px var(--hds-border-style-solid) var(--_border);
      border-radius: var(--hds-radius-full);
      padding-block: var(--hds-space-2xs);
      padding-inline: var(--_padding);
      background: var(--_bg);
      color: var(--_fg);
      box-shadow: var(--_shadow);
      font-family: var(--hds-font-family);
      font-size: var(--_font-size);
      font-weight: var(--hds-font-weight-semibold);
      line-height: var(--hds-line-height-tight);
      text-decoration: none;
      cursor: pointer;

      &:focus-visible {
        outline: 2px solid var(--hds-color-focus);
        outline-offset: 2px;
        box-shadow: 0 0 0 6px
          color-mix(in oklab, var(--hds-color-focus) 25%, transparent);
      }

      &:disabled,
      &[aria-disabled="true"] {
        box-shadow: none;
        opacity: 0.55;
        cursor: not-allowed;
      }

      &:disabled {
        pointer-events: none;
      }
    }

    .hds-button__content,
    .hds-button__loading {
      grid-area: stack;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: var(--hds-space-xs);
    }

    .hds-button__loading {
      visibility: hidden;
    }

    :host([loading]) .hds-button__content {
      visibility: hidden;
    }

    :host([loading]) .hds-button__loading {
      visibility: visible;
    }

    .hds-button__spinner {
      inline-size: 1em;
      block-size: 1em;
      flex: 0 0 auto;
      border: 2px var(--hds-border-style-solid) currentColor;
      border-inline-end-color: transparent;
      border-radius: var(--hds-radius-full);
      animation: hds-button-spin 700ms var(--hds-ease-linear) infinite;
    }

    .hds-button__live {
      position: absolute;
      inline-size: 1px;
      block-size: 1px;
      overflow: hidden;
      clip-path: inset(50%);
      white-space: nowrap;
    }

    @keyframes hds-button-spin {
      to {
        rotate: 360deg;
      }
    }

    @media (hover: hover) {
      .hds-button:hover:not(:disabled, [aria-disabled="true"]) {
        background: var(
          --_bg-hover,
          color-mix(in oklab, var(--_bg) 86%, black)
        );
      }
    }

    @media (prefers-reduced-motion: no-preference) {
      .hds-button {
        transition-property:
          background-color, border-color, color, box-shadow, translate, scale;
        transition-duration: var(--hds-duration-normal);
        transition-timing-function: var(--hds-ease-out);

        &:active:not(:disabled, [aria-disabled="true"]) {
          scale: 0.97;
        }
      }

      @media (hover: hover) {
        .hds-button:hover:not(
          :active,
          :focus-visible,
          :disabled,
          [aria-disabled="true"]
        ) {
          translate: 0 -1px;
          box-shadow: var(--hds-shadow-md);
        }
      }
    }

    @media (prefers-reduced-motion: reduce) {
      .hds-button__spinner {
        animation-duration: 6s;
      }
    }

    @media (forced-colors: active) {
      .hds-button {
        border-color: ButtonText;
      }

      .hds-button:disabled,
      .hds-button[aria-disabled="true"] {
        border-color: GrayText;
        color: GrayText;
        opacity: 1;
      }
    }
  </style>
`;

export const html = (): string => `
  <button class="hds-button" type="button">
    <span class="hds-button__content">
      <slot name="start"></slot>
      <span><slot></slot></span>
      <slot name="end"></slot>
    </span>
    <span class="hds-button__loading" aria-hidden="true">
      <span class="hds-button__spinner"></span>
      <span data-loading-label></span>
    </span>
  </button>
  <span class="hds-button__live" role="status" aria-live="polite" data-live-status></span>
`;

const Template = {
  render(): string {
    return `
      ${css()}
      ${html()}
    `;
  },

  update(root: ShadowRoot, state: ButtonState): void {
    const button = find<HTMLButtonElement>(root, ".hds-button");
    const label = find<HTMLElement>(root, "[data-loading-label]");
    const liveStatus = find<HTMLElement>(root, "[data-live-status]");

    button.type = state.type;
    button.disabled = state.disabled;

    setStringAttribute(
      button,
      "aria-disabled",
      state.loading && !state.disabled ? "true" : "",
    );
    setStringAttribute(button, "aria-busy", state.loading ? "true" : "");
    setStringAttribute(button, "aria-label", state.ariaLabel);
    setStringAttribute(button, "aria-pressed", state.ariaPressed);
    setStringAttribute(button, "aria-expanded", state.ariaExpanded);
    setStringAttribute(button, "aria-haspopup", state.ariaHaspopup);

    label.textContent = state.loadingLabel;
    liveStatus.textContent = state.loading ? state.loadingLabel : "";
  },
};

export default Template;
