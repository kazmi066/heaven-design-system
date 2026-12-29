import {
  errorStyles,
  find,
  hintStyles,
  setStringAttribute,
  syncFieldValidity,
  syncHint,
} from "../shared/field.js";
import type {
  SwitchInputState,
  SwitchInputTemplateArgs,
} from "./switch-input.types.js";

export const css = (): string => `
  <style>
    :host {
      display: inline-block;
      vertical-align: top;
    }

    :host([hidden]) {
      display: none;
    }

    .hds-switch-input {
      --_track-inline: 3.125rem;
      --_track-block: 1.75rem;
      --_thumb: 1.25rem;
      --_inset: 0.1875rem;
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
      justify-self: start;
      cursor: pointer;
    }

    .hds-switch-input__control {
      appearance: none;
      -webkit-appearance: none;
      box-sizing: border-box;
      display: flex;
      align-items: center;
      inline-size: var(--_track-inline);
      block-size: var(--_track-block);
      flex: 0 0 auto;
      margin-block: max(0px, (1lh - var(--_track-block)) / 2) 0;
      margin-inline: 0;
      border: 1px var(--hds-border-style-solid) var(--hds-color-border-control);
      border-radius: var(--hds-radius-full);
      padding-inline: var(--_inset);
      background: var(--hds-color-neutral-soft);
      color: var(--hds-color-border-control);
      box-shadow: var(--hds-shadow-sm);
      cursor: inherit;
      font: inherit;

      &::before {
        inline-size: var(--_thumb);
        block-size: var(--_thumb);
        border-radius: var(--hds-radius-full);
        background: currentColor;
        box-shadow: var(--hds-shadow-sm);
        content: "";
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

    .hds-switch-input__field:has(.hds-switch-input__label:empty)
      .hds-switch-input__control {
      margin-block: 0;
    }

    .hds-switch-input__field:has(.hds-switch-input__control:disabled) {
      cursor: not-allowed;
      opacity: 0.6;
    }

    :host([required]) .hds-switch-input__label::after {
      content: " *" / "";
      color: var(--hds-color-text-danger);
    }

${hintStyles("hds-switch-input")}

    .hds-switch-input__hint {
      margin-inline-start: calc(var(--_track-inline) + var(--hds-space-xs));
    }

${errorStyles("hds-switch-input")}

    .hds-switch-input__error {
      margin-inline-start: calc(var(--_track-inline) + var(--hds-space-xs));
    }

    .hds-switch-input__label {
      margin-block-start: max(0px, (var(--_track-block) - 1lh) / 2);
    }

    .hds-switch-input__label:empty {
      display: none;
    }

    @media (pointer: coarse) {
      .hds-switch-input__field {
        box-sizing: border-box;
        min-inline-size: 2.75rem;
        padding-block: max(0px, (2.75rem - max(1lh, var(--_track-block))) / 2);
      }

      .hds-switch-input__field:has(.hds-switch-input__label:empty) {
        justify-content: center;
      }
    }

    @media (hover: hover) {
      .hds-switch-input__control:hover:not(:disabled) {
        border-color: var(--hds-color-text);
      }
    }

    @media (prefers-reduced-motion: no-preference) {
      .hds-switch-input__control {
        transition-property: background-color, border-color, box-shadow;
        transition-duration: var(--hds-duration-normal);
        transition-timing-function: var(--hds-ease-out);

        &::before {
          transition:
            translate var(--hds-duration-slow) var(--hds-ease-settle),
            scale var(--hds-duration-normal) var(--hds-ease-out),
            background-color var(--hds-duration-normal) var(--hds-ease-out);
        }

        &:active:not(:disabled)::before {
          scale: 1.15 0.95;
        }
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

      .hds-switch-input__field:has(.hds-switch-input__control:disabled) {
        opacity: 1;
        color: GrayText;
      }

      .hds-switch-input__control:disabled {
        border-color: GrayText;
        background: Canvas;
        color: GrayText;
      }

      .hds-switch-input__control:checked:disabled {
        border-color: GrayText;
        background: GrayText;
        color: Canvas;
      }
    }
  </style>
`;

export const html = ({
  controlId = "hds-switch-input-control",
  hintId = "hds-switch-input-hint",
  errorId = "hds-switch-input-error",
}: SwitchInputTemplateArgs = {}): string => `
  <span class="hds-switch-input">
    <label class="hds-switch-input__field" for="${controlId}">
      <input
        class="hds-switch-input__control"
        id="${controlId}"
        type="checkbox"
        switch
        role="switch"
      />
      <span
        class="hds-switch-input__label"
        data-label
      ></span>
    </label>
    <span
      class="hds-switch-input__hint"
      id="${hintId}"
      data-hint
    ></span>
    <span
      class="hds-switch-input__error"
      id="${errorId}"
      data-error
    ></span>
  </span>
`;

const Template = {
  render(args: SwitchInputTemplateArgs = {}): string {
    return `
      ${css()}
      ${html(args)}
    `;
  },

  update(root: ShadowRoot, state: SwitchInputState): void {
    const label = find<HTMLElement>(root, "[data-label]");
    const hint = find<HTMLElement>(root, "[data-hint]");
    const input = find<HTMLInputElement>(root, ".hds-switch-input__control");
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
