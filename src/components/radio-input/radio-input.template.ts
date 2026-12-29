import {
  errorStyles,
  find,
  hintStyles,
  setStringAttribute,
  syncFieldValidity,
  syncHint,
} from "../shared/field.js";
import type {
  RadioInputState,
  RadioInputTemplateArgs,
} from "./radio-input.types.js";

export const cssText = (): string => `
    hds-radio-input {
      display: inline-block;
      vertical-align: top;
    }

    hds-radio-input[hidden] {
      display: none;
    }

    .hds-radio-input-wrap {
      --_size: 1.5rem;
      display: grid;
      gap: var(--hds-space-2xs);
      color: var(--hds-color-text);
      font-family: var(--hds-font-family);
      font-size: inherit;
      font-weight: inherit;
      line-height: inherit;
    }

    .hds-radio-input {
      display: inline-flex;
      align-items: flex-start;
      gap: var(--hds-space-xs);
      justify-self: start;
      cursor: pointer;
    }

    .hds-radio-input__control {
      appearance: none;
      -webkit-appearance: none;
      box-sizing: border-box;
      display: grid;
      place-content: center;
      inline-size: var(--_size);
      block-size: var(--_size);
      flex: 0 0 auto;
      margin-block: max(0px, (1lh - var(--_size)) / 2) 0;
      margin-inline: 0;
      border: 1.5px var(--hds-border-style-solid) var(--hds-color-border-control);
      border-radius: var(--hds-radius-full);
      background: var(--hds-color-surface);
      color: var(--hds-color-accent-strong);
      box-shadow: var(--hds-shadow-sm);
      cursor: inherit;
      font: inherit;

      &::before {
        inline-size: 0.75rem;
        block-size: 0.75rem;
        border-radius: var(--hds-radius-full);
        background: currentColor;
        content: "";
        scale: 0;
      }

      &:checked {
        border-color: var(--hds-color-accent-strong);
      }

      &:checked::before {
        scale: 1;
      }

      &:focus-visible {
        outline: 2px solid var(--hds-color-focus);
        outline-offset: 2px;
        box-shadow: 0 0 0 6px
          color-mix(in oklab, var(--hds-color-focus) 22%, transparent);
      }

      &:user-invalid,
      &[aria-invalid="true"] {
        border-color: var(--hds-color-text-danger);
      }

      &:user-invalid:focus-visible,
      &[aria-invalid="true"]:focus-visible {
        outline-color: var(--hds-color-text-danger);
      }

      &:disabled {
        box-shadow: none;
      }

      &:disabled:not(:checked) {
        background: var(--hds-color-surface-hover);
      }
    }

    .hds-radio-input:has(.hds-radio-input__label:empty)
      .hds-radio-input__control {
      margin-block: 0;
    }

    .hds-radio-input:has(.hds-radio-input__control:disabled) {
      cursor: not-allowed;
      opacity: 0.6;
    }

${hintStyles("hds-radio-input")}

    .hds-radio-input__hint {
      margin-inline-start: calc(var(--_size) + var(--hds-space-xs));
    }

${errorStyles("hds-radio-input")}

    .hds-radio-input__error {
      margin-inline-start: calc(var(--_size) + var(--hds-space-xs));
    }

    .hds-radio-input__label {
      margin-block-start: max(0px, (var(--_size) - 1lh) / 2);
    }

    .hds-radio-input__label:empty {
      display: none;
    }

    @media (pointer: coarse) {
      .hds-radio-input {
        box-sizing: border-box;
        min-inline-size: 2.75rem;
        padding-block: max(0px, (2.75rem - max(1lh, var(--_size))) / 2);
      }

      .hds-radio-input:has(.hds-radio-input__label:empty) {
        justify-content: center;
      }
    }

    @media (hover: hover) {
      .hds-radio-input__control:hover:not(:disabled) {
        border-color: var(--hds-color-text);
      }
    }

    @media (prefers-reduced-motion: no-preference) {
      .hds-radio-input__control {
        transition-property: background-color, border-color, box-shadow, scale;
        transition-duration: var(--hds-duration-normal);
        transition-timing-function: var(--hds-ease-out);

        &::before {
          transition: scale var(--hds-duration-slow) var(--hds-ease-settle);
        }

        &:active:not(:disabled) {
          scale: 0.92;
        }
      }
    }

    @media (forced-colors: active) {
      .hds-radio-input__control {
        forced-color-adjust: none;
        border-color: ButtonText;
        background: Canvas;
        color: CanvasText;
      }

      .hds-radio-input__control:checked {
        border-color: Highlight;
        background: Highlight;
        color: HighlightText;
      }

      .hds-radio-input:has(.hds-radio-input__control:disabled) {
        opacity: 1;
        color: GrayText;
      }

      .hds-radio-input__control:disabled {
        border-color: GrayText;
        background: Canvas;
        color: GrayText;
      }

      .hds-radio-input__control:checked:disabled {
        border-color: GrayText;
        background: GrayText;
        color: Canvas;
      }
    }
`;

export const css = (): string => `
  <style id="hds-radio-input-styles">
${cssText()}
  </style>
`;

export const html = ({
  controlId = "hds-radio-input-control",
  hintId = "hds-radio-input-hint",
  errorId = "hds-radio-input-error",
}: RadioInputTemplateArgs = {}): string => `
  <span class="hds-radio-input-wrap">
    <label class="hds-radio-input" for="${controlId}">
      <input
        class="hds-radio-input__control"
        id="${controlId}"
        type="radio"
      />
      <span
        class="hds-radio-input__label"
        data-label
      ></span>
    </label>
    <span
      class="hds-radio-input__hint"
      id="${hintId}"
      data-hint
    ></span>
    <span
      class="hds-radio-input__error"
      id="${errorId}"
      data-error
    ></span>
  </span>
`;

const Template = {
  render(args: RadioInputTemplateArgs = {}): string {
    return html(args);
  },

  update(root: HTMLElement, state: RadioInputState): void {
    const label = find<HTMLElement>(root, "[data-label]");
    const hint = find<HTMLElement>(root, "[data-hint]");
    const input = find<HTMLInputElement>(root, ".hds-radio-input__control");
    const error = find<HTMLElement>(root, "[data-error]");

    label.textContent = state.label;
    const hintId = syncHint(hint, state.hint);

    input.value = state.value;
    input.disabled = state.disabled;
    input.required = state.required;

    setStringAttribute(input, "name", state.name);
    setStringAttribute(input, "aria-label", state.label ? "" : state.ariaLabel);

    syncFieldValidity(input, error, state.errorMessage, hintId);
  },
};

export default Template;
