import {
  errorStyles,
  find,
  hintStyles,
  setStringAttribute,
  syncFieldValidity,
  syncHint,
} from "../shared/field.js";
import { fieldBoxStyles } from "../shared/text-field.js";
import type { TimeInputState } from "./time-input.types.js";

export const css = (): string => `
  <style>
    :host {
      display: block;
    }

    :host([hidden]) {
      display: none;
    }

    .hds-time-input {
      display: grid;
      gap: var(--hds-space-2xs);
      font-family: var(--hds-font-family);
    }

${hintStyles("hds-time-input")}

${fieldBoxStyles("hds-time-input")}

${errorStyles("hds-time-input")}

    .hds-time-input__field {
      inline-size: min(100%, 11rem);
    }

    .hds-time-input__control {
      appearance: none;
      font-variant-numeric: tabular-nums;

      /* Safari fills an empty field with an example time. */
      &[data-empty]:not(:focus) {
        color: var(--hds-color-text-weak);
      }

      /* iOS centers the time. */
      &::-webkit-date-and-time-value {
        text-align: start;
      }

      &::-webkit-calendar-picker-indicator {
        cursor: pointer;
      }
    }
  </style>
`;

export const html = (): string => `
  <div class="hds-time-input">
    <label class="hds-time-input__label" for="control" data-label></label>
    <p class="hds-time-input__hint" id="hint" data-hint></p>
    <div class="hds-time-input__field">
      <input class="hds-time-input__control" id="control" type="time" />
    </div>
    <p class="hds-time-input__error" id="error" data-error></p>
  </div>
`;

const Template = {
  render(): string {
    return `${css()}${html()}`;
  },

  update(root: ParentNode, state: TimeInputState): void {
    const input = find<HTMLInputElement>(root, "#control");

    find<HTMLElement>(root, "[data-label]").textContent = state.label;
    const hintId = syncHint(find<HTMLElement>(root, "[data-hint]"), state.hint);

    input.toggleAttribute("data-empty", !input.value);
    input.disabled = state.disabled;
    input.readOnly = state.readonly;
    input.required = state.required;
    setStringAttribute(input, "name", state.name);
    setStringAttribute(input, "min", state.min);
    setStringAttribute(input, "max", state.max);
    setStringAttribute(input, "step", state.step);
    setStringAttribute(input, "aria-label", state.label ? "" : state.ariaLabel);

    syncFieldValidity(
      input,
      find<HTMLElement>(root, "[data-error]"),
      state.errorMessage,
      hintId,
    );
  },
};

export default Template;
