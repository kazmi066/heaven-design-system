import {
  attribute,
  errorStyles,
  find,
  setError,
  setStringAttribute,
} from "../shared/field.js";
import type {
  SwitchInputState,
  SwitchInputTemplateArgs,
} from "./switch-input.types.js";

export const css = (): string => `
  <style id="hds-switch-input-styles">
    hds-switch-input {
      display: inline-block;
      vertical-align: top;
    }

    hds-switch-input[hidden] {
      display: none;
    }

    .hds-switch-input {
      --_track-inline: 2.75rem;
      --_track-block: 1.5rem;
      --_thumb: 1.125rem;
      --_inset: 0.125rem;
      --_travel: calc(
        var(--_track-inline) - var(--_thumb) - 2 * var(--_inset) - 2px
      );
      --_direction: 1;
      display: grid;
      gap: var(--hds-space-2xs);
      color: var(--hds-color-text);
      font-family: var(--hds-font-family);
      font-size: inherit;
      font-weight: inherit;
      line-height: inherit;

      &:dir(rtl) {
        --_direction: -1;
      }
    }

    .hds-switch-input__field {
      display: inline-flex;
      align-items: flex-start;
      gap: var(--hds-space-xs);
      min-block-size: var(--_track-block);
      cursor: pointer;
    }

    .hds-switch-input__control {
      appearance: none;
      box-sizing: border-box;
      display: flex;
      align-items: center;
      inline-size: var(--_track-inline);
      block-size: var(--_track-block);
      flex: 0 0 auto;
      margin: max(0px, (1lh - var(--_track-block)) / 2) 0 0;
      border: 1px var(--hds-border-style-solid) var(--hds-color-border-control);
      border-radius: var(--hds-radius-full);
      padding-inline: var(--_inset);
      background: var(--hds-color-surface);
      color: var(--hds-color-border-control);
      box-shadow: var(--hds-shadow-sm);
      cursor: inherit;
      font: inherit;
      transition-property: background-color, border-color, box-shadow, scale;
      transition-duration: var(--hds-duration-normal);
      transition-timing-function: var(--hds-ease-out);

      &::before {
        inline-size: var(--_thumb);
        block-size: var(--_thumb);
        border-radius: var(--hds-radius-full);
        background: currentColor;
        box-shadow: var(--hds-shadow-sm);
        content: "";
        transition-property: translate, background-color;
        transition-duration: var(--hds-duration-normal);
        transition-timing-function: var(--hds-ease-out);
      }

      &:hover:not(:disabled) {
        border-color: var(--hds-color-text);
      }

      &:active:not(:disabled) {
        scale: 0.95;
      }

      &:checked {
        border-color: var(--hds-color-accent-strong);
        background: var(--hds-color-accent-strong);
        color: var(--hds-color-text-on-strong);
      }

      &:checked::before {
        translate: calc(var(--_travel) * var(--_direction)) 0;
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

    .hds-switch-input__field:has(.hds-switch-input__control:disabled) {
      cursor: not-allowed;
      opacity: 0.6;
    }

    hds-switch-input[required] .hds-switch-input__label::after {
      content: " *" / "";
      color: var(--hds-color-text-danger);
    }

${errorStyles("hds-switch-input")}

    .hds-switch-input__error {
      margin-inline-start: calc(var(--_track-inline) + var(--hds-space-xs));
    }

    .hds-switch-input__label:empty,
    .hds-switch-input__error:empty {
      display: none;
    }

    @media (prefers-reduced-motion: reduce) {
      .hds-switch-input__control,
      .hds-switch-input__control::before,
      .hds-switch-input__error {
        transition-duration: var(--hds-duration-instant);
      }

      .hds-switch-input__control:active:not(:disabled) {
        scale: none;
      }
    }

    @media (forced-colors: active) {
      .hds-switch-input__control {
        forced-color-adjust: none;
        border-color: CanvasText;
        background: Canvas;
        color: CanvasText;
      }

      .hds-switch-input__control:checked {
        border-color: Highlight;
        background: Highlight;
        color: HighlightText;
      }

      .hds-switch-input__control:disabled {
        border-color: GrayText;
        color: GrayText;
      }

      .hds-switch-input__error::before {
        background: CanvasText;
      }
    }
  </style>
`;

export const html = ({
  label = "",
  name = "",
  value = "on",
  ariaLabel = "",
  errorMessage = "",
  checked = false,
  disabled = false,
  required = false,
  controlId = "hds-switch-input-control",
  labelId = "hds-switch-input-label",
  errorId = "hds-switch-input-error",
}: SwitchInputTemplateArgs = {}): string => `
  <span class="hds-switch-input">
    <label class="hds-switch-input__field" for="${controlId}">
      <input
        class="hds-switch-input__control"
        id="${controlId}"
        type="checkbox"
        role="switch"
        ${attribute("name", name)}
        value="${value}"
        ${label ? `aria-labelledby="${labelId}"` : attribute("aria-label", ariaLabel)}
        ${checked ? "checked" : ""}
        ${disabled ? "disabled" : ""}
        ${required ? "required" : ""}
      />
      <span
        class="hds-switch-input__label"
        id="${labelId}"
        data-label
      >${label}</span>
    </label>
    <span
      class="hds-switch-input__error"
      id="${errorId}"
      data-error
      role="alert"
    >${errorMessage}</span>
  </span>
`;

const Template = {
  render(args: SwitchInputTemplateArgs = {}): string {
    return html(args);
  },

  update(root: HTMLElement, state: SwitchInputState): void {
    const label = find<HTMLElement>(root, "[data-label]");
    const input = find<HTMLInputElement>(root, ".hds-switch-input__control");
    const error = find<HTMLElement>(root, "[data-error]");

    label.textContent = state.label;

    input.value = state.value;
    input.checked = state.checked;
    input.disabled = state.disabled;
    input.required = state.required;

    setStringAttribute(input, "name", state.name);
    setStringAttribute(input, "aria-label", state.label ? "" : state.ariaLabel);
    setStringAttribute(input, "aria-labelledby", state.label ? label.id : "");

    setError(input, error, state.errorMessage);
  },
};

export default Template;
