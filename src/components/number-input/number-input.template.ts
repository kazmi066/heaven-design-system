import {
  errorStyles,
  find,
  hintStyles,
  setStringAttribute,
  syncFieldValidity,
  syncHint,
} from "../shared/field.js";
import { fieldBoxStyles } from "../shared/text-field.js";
import type { NumberInputState } from "./number-input.types.js";

export const css = (): string => `
  <style>
    :host {
      display: block;
    }

    :host([hidden]) {
      display: none;
    }

    .hds-number-input {
      display: grid;
      gap: var(--hds-space-2xs);
      font-family: var(--hds-font-family);
    }

${hintStyles("hds-number-input")}

${fieldBoxStyles("hds-number-input")}

${errorStyles("hds-number-input")}

    .hds-number-input__field {
      gap: 0;
      inline-size: min(100%, 11rem);
      padding-inline: 0.1875rem;
    }

    .hds-number-input__control {
      appearance: textfield;
      font-variant-numeric: tabular-nums;
      text-align: center;

      &::-webkit-inner-spin-button,
      &::-webkit-outer-spin-button {
        appearance: none;
        margin: 0;
      }
    }

    .hds-number-input__step {
      display: grid;
      flex: none;
      place-items: center;
      box-sizing: border-box;
      inline-size: 2.25rem;
      block-size: 2.25rem;
      margin: 0;
      border: 1px var(--hds-border-style-solid) transparent;
      border-radius: calc(var(--hds-radius-lg) - 0.1875rem);
      padding: 0;
      background: transparent;
      color: inherit;
      cursor: pointer;
      touch-action: manipulation;

      &:disabled {
        opacity: 0.4;
        cursor: not-allowed;
      }

      & > svg {
        inline-size: 1rem;
        block-size: 1rem;
      }
    }

    .hds-number-input__status {
      position: absolute;
      inline-size: 1px;
      block-size: 1px;
      overflow: hidden;
      clip-path: inset(50%);
      white-space: nowrap;
    }

    @media (pointer: coarse) {
      .hds-number-input__field {
        padding-inline: 0;
      }

      .hds-number-input__step {
        inline-size: 2.75rem;
        block-size: 2.75rem;
      }
    }

    @media (hover: hover) {
      .hds-number-input__step:hover:not(:disabled) {
        background: var(--hds-color-neutral-soft);
      }
    }

    @media (prefers-reduced-motion: no-preference) {
      .hds-number-input__step {
        transition-property: background-color, scale;
        transition-duration: var(--hds-duration-normal);
        transition-timing-function: var(--hds-ease-out);

        &:active:not(:disabled) {
          scale: 0.94;
        }
      }
    }

    @media (forced-colors: active) {
      .hds-number-input__step:disabled {
        color: GrayText;
        opacity: 1;
      }
    }
  </style>
`;

const stepButton = (name: string, path: string): string => `
      <button
        class="hds-number-input__step"
        type="button"
        tabindex="-1"
        data-${name}
      >
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="2.5"
          stroke-linecap="round"
          aria-hidden="true"
        >
          <path d="${path}"></path>
        </svg>
      </button>`;

export const html = (): string => `
  <div class="hds-number-input">
    <label class="hds-number-input__label" for="control" data-label></label>
    <p class="hds-number-input__hint" id="hint" data-hint></p>
    <div class="hds-number-input__field">${stepButton("decrease", "M5 12h14")}
      <input
        class="hds-number-input__control"
        id="control"
        type="number"
      />${stepButton("increase", "M5 12h14M12 5v14")}
    </div>
    <span class="hds-number-input__status" role="status" data-status></span>
    <p class="hds-number-input__error" id="error" data-error></p>
  </div>
`;

const Template = {
  render(): string {
    return `${css()}${html()}`;
  },

  update(root: ParentNode, state: NumberInputState): void {
    const input = find<HTMLInputElement>(root, "#control");
    const decrease = find<HTMLButtonElement>(root, "[data-decrease]");
    const increase = find<HTMLButtonElement>(root, "[data-increase]");

    find<HTMLElement>(root, "[data-label]").textContent = state.label;
    const hintId = syncHint(find<HTMLElement>(root, "[data-hint]"), state.hint);

    input.disabled = state.disabled;
    input.readOnly = state.readonly;
    input.required = state.required;
    setStringAttribute(input, "name", state.name);
    setStringAttribute(input, "min", state.min);
    setStringAttribute(input, "max", state.max);
    setStringAttribute(input, "step", state.step);
    setStringAttribute(input, "autocomplete", state.autocomplete);
    setStringAttribute(input, "aria-label", state.label ? "" : state.ariaLabel);

    // Negative numbers need the full keyboard, which numeric ones leave out.
    const whole = !state.step || Number.isInteger(Number(state.step));
    const positive = state.min !== "" && Number(state.min) >= 0;
    setStringAttribute(
      input,
      "inputmode",
      positive ? (whole ? "numeric" : "decimal") : "",
    );

    const locked = state.disabled || state.readonly;
    const value = input.valueAsNumber;
    decrease.disabled =
      locked || (state.min !== "" && value <= Number(state.min));
    increase.disabled =
      locked || (state.max !== "" && value >= Number(state.max));
    decrease.setAttribute("aria-label", state.decreaseLabel);
    increase.setAttribute("aria-label", state.increaseLabel);

    syncFieldValidity(
      input,
      find<HTMLElement>(root, "[data-error]"),
      state.errorMessage,
      hintId,
    );
  },
};

export default Template;
