import {
  errorStyles,
  find,
  hintStyles,
  setStringAttribute,
  syncFieldValidity,
  syncHint,
} from "../shared/field.js";
import type {
  CheckboxInputState,
  CheckboxInputTemplateArgs,
} from "./checkbox-input.types.js";

const CHECK_ICON =
  "url('data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 16 16%22%3E%3Cpath fill=%22none%22 stroke=%22%23000%22 stroke-width=%222.25%22 stroke-linecap=%22round%22 stroke-linejoin=%22round%22 d=%22M3.25 8.5 6.5 11.75 12.75 4.5%22/%3E%3C/svg%3E')";

const INDETERMINATE_ICON =
  "url('data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 16 16%22%3E%3Cpath fill=%22none%22 stroke=%22%23000%22 stroke-width=%222.25%22 stroke-linecap=%22round%22 d=%22M3.5 8h9%22/%3E%3C/svg%3E')";

export const css = (): string => `
  <style>
    :host {
      display: inline-block;
      vertical-align: top;
    }

    :host([hidden]) {
      display: none;
    }

    .hds-checkbox-input {
      --_size: 1.5rem;
      display: grid;
      gap: var(--hds-space-2xs);
      color: var(--hds-color-text);
      font-family: var(--hds-font-family);
      font-size: inherit;
      font-weight: inherit;
      line-height: inherit;
    }

    .hds-checkbox-input__field {
      display: inline-flex;
      align-items: flex-start;
      gap: var(--hds-space-xs);
      justify-self: start;
      cursor: pointer;
    }

    .hds-checkbox-input__control {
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
      border-radius: var(--hds-radius-md);
      background: var(--hds-color-surface);
      color: var(--hds-color-text-on-strong);
      box-shadow: var(--hds-shadow-sm);
      cursor: inherit;
      font: inherit;

      &::before {
        inline-size: 1rem;
        block-size: 1rem;
        background: currentColor;
        mask: ${CHECK_ICON} center / contain no-repeat;
        content: "";
        clip-path: inset(0 100% 0 0);
      }

      &:checked,
      &:indeterminate {
        border-color: var(--hds-color-accent-strong);
        background: var(--hds-color-accent-strong);
      }

      &:checked::before,
      &:indeterminate::before {
        clip-path: inset(0);
      }

      &:indeterminate::before {
        mask-image: ${INDETERMINATE_ICON};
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

      &:disabled:not(:checked, :indeterminate) {
        background: var(--hds-color-surface-hover);
      }
    }

    .hds-checkbox-input__field:has(.hds-checkbox-input__label:empty)
      .hds-checkbox-input__control {
      margin-block: 0;
    }

    .hds-checkbox-input__field:has(.hds-checkbox-input__control:disabled) {
      cursor: not-allowed;
      opacity: 0.6;
    }

    :host([required]) .hds-checkbox-input__label::after {
      content: " *" / "";
      color: var(--hds-color-text-danger);
    }

${hintStyles("hds-checkbox-input")}

    .hds-checkbox-input__hint {
      margin-inline-start: calc(var(--_size) + var(--hds-space-xs));
    }

${errorStyles("hds-checkbox-input")}

    .hds-checkbox-input__error {
      margin-inline-start: calc(var(--_size) + var(--hds-space-xs));
    }

    .hds-checkbox-input__label {
      margin-block-start: max(0px, (var(--_size) - 1lh) / 2);
    }

    .hds-checkbox-input__label:empty {
      display: none;
    }

    @media (pointer: coarse) {
      .hds-checkbox-input__field {
        box-sizing: border-box;
        min-inline-size: 2.75rem;
        padding-block: max(0px, (2.75rem - max(1lh, var(--_size))) / 2);
      }

      .hds-checkbox-input__field:has(.hds-checkbox-input__label:empty) {
        justify-content: center;
      }
    }

    @media (hover: hover) {
      .hds-checkbox-input__control:hover:not(:disabled) {
        border-color: var(--hds-color-text);
      }
    }

    @media (prefers-reduced-motion: no-preference) {
      .hds-checkbox-input__control {
        transition-property: background-color, border-color, box-shadow, scale;
        transition-duration: var(--hds-duration-normal);
        transition-timing-function: var(--hds-ease-out);

        &::before {
          transition: clip-path var(--hds-duration-slow) var(--hds-ease-out);
        }

        &:active:not(:disabled) {
          scale: 0.92;
        }
      }
    }

    @media (forced-colors: active) {
      .hds-checkbox-input__control {
        forced-color-adjust: none;
        border-color: ButtonText;
        background: Canvas;
        color: CanvasText;
      }

      .hds-checkbox-input__control:checked,
      .hds-checkbox-input__control:indeterminate {
        border-color: Highlight;
        background: Highlight;
        color: HighlightText;
      }

      .hds-checkbox-input__field:has(.hds-checkbox-input__control:disabled) {
        opacity: 1;
        color: GrayText;
      }

      .hds-checkbox-input__control:disabled {
        border-color: GrayText;
        background: Canvas;
        color: GrayText;
      }

      .hds-checkbox-input__control:checked:disabled,
      .hds-checkbox-input__control:indeterminate:disabled {
        border-color: GrayText;
        background: GrayText;
        color: Canvas;
      }
    }
  </style>
`;

export const html = ({
  controlId = "hds-checkbox-input-control",
  hintId = "hds-checkbox-input-hint",
  errorId = "hds-checkbox-input-error",
}: CheckboxInputTemplateArgs = {}): string => `
  <span class="hds-checkbox-input">
    <label class="hds-checkbox-input__field" for="${controlId}">
      <input
        class="hds-checkbox-input__control"
        id="${controlId}"
        type="checkbox"
      />
      <span
        class="hds-checkbox-input__label"
        data-label
      ></span>
    </label>
    <span
      class="hds-checkbox-input__hint"
      id="${hintId}"
      data-hint
    ></span>
    <span
      class="hds-checkbox-input__error"
      id="${errorId}"
      data-error
    ></span>
  </span>
`;

const Template = {
  render(args: CheckboxInputTemplateArgs = {}): string {
    return `
      ${css()}
      ${html(args)}
    `;
  },

  update(root: ShadowRoot, state: CheckboxInputState): void {
    const label = find<HTMLElement>(root, "[data-label]");
    const hint = find<HTMLElement>(root, "[data-hint]");
    const input = find<HTMLInputElement>(root, ".hds-checkbox-input__control");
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
