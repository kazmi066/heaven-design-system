import {
  errorStyles,
  find,
  hintStyles,
  setStringAttribute,
  syncHint,
} from "../shared/field.js";
import { DATE_PARTS } from "./date-input.constants.js";
import type { DateInputState, DatePart } from "./date-input.types.js";

export const css = (): string => `
  <style>
    :host {
      display: block;
    }

    :host([hidden]) {
      display: none;
    }

    .hds-date-input {
      min-inline-size: 0;
      margin: 0;
      border: 0;
      padding: 0;
      font-family: var(--hds-font-family);
    }

    .hds-date-input__label {
      padding: 0;
      color: var(--hds-color-text);
      font-size: var(--hds-font-size-sm);
      font-weight: var(--hds-font-weight-semibold);
      line-height: var(--hds-line-height-normal);
    }

    .hds-date-input__label:empty {
      display: none;
    }

    :host([required]) .hds-date-input__label::after {
      content: " *" / "";
      color: var(--hds-color-text-danger);
    }

${hintStyles("hds-date-input")}

${errorStyles("hds-date-input")}

    .hds-date-input__hint,
    .hds-date-input__parts,
    .hds-date-input__error {
      margin-block-start: var(--hds-space-2xs);
    }

    .hds-date-input__parts {
      display: flex;
      flex-wrap: wrap;
      gap: var(--hds-space-xs) var(--hds-space-sm);
    }

    .hds-date-input__part {
      display: grid;
      gap: var(--hds-space-2xs);
    }

    .hds-date-input__part-label {
      color: var(--hds-color-text);
      font-size: var(--hds-font-size-sm);
      font-weight: var(--hds-font-weight-medium);
      line-height: var(--hds-line-height-normal);
    }

    .hds-date-input__control {
      box-sizing: border-box;
      inline-size: calc(2ch + 2 * var(--hds-space-md) + 2px);
      min-inline-size: 100%;
      min-block-size: 2.75rem;
      margin: 0;
      border: 1px var(--hds-border-style-solid) var(--hds-color-border-control);
      border-radius: var(--hds-radius-lg);
      padding-block: var(--hds-space-xs);
      padding-inline: var(--hds-space-sm);
      background: var(--hds-color-surface);
      color: var(--hds-color-text);
      box-shadow: var(--hds-shadow-sm);
      font: inherit;
      /* Never below 16px, so iOS does not zoom the page on focus. */
      font-size: max(1rem, 1em);
      font-variant-numeric: tabular-nums;
      line-height: var(--hds-line-height-normal);

      &:focus-visible {
        border-color: var(--hds-color-focus);
        outline: 2px solid var(--hds-color-focus);
        outline-offset: -1px;
        box-shadow: 0 0 0 5px
          color-mix(in oklab, var(--hds-color-focus) 22%, transparent);
      }

      &[aria-invalid="true"] {
        border-color: var(--hds-color-text-danger);
      }

      &[aria-invalid="true"]:focus-visible {
        outline-color: var(--hds-color-text-danger);
        box-shadow: 0 0 0 5px
          color-mix(in oklab, var(--hds-color-text-danger) 22%, transparent);
      }

      &:disabled {
        background: var(--hds-color-surface-hover);
        color: var(--hds-color-text-weak);
        box-shadow: none;
        cursor: not-allowed;
        opacity: 0.6;
      }
    }

    #year {
      inline-size: calc(4ch + 2 * var(--hds-space-md) + 2px);
    }

    @media (hover: hover) {
      .hds-date-input__control:hover:not(:disabled) {
        border-color: var(--hds-color-text);
      }

      .hds-date-input__control:hover:not(:disabled, :focus-visible) {
        background: var(--hds-color-surface-hover);
      }
    }

    @media (prefers-reduced-motion: no-preference) {
      .hds-date-input__control {
        transition-property: background-color, border-color, box-shadow;
        transition-duration: var(--hds-duration-normal);
        transition-timing-function: var(--hds-ease-out);
      }
    }

    @media (forced-colors: active) {
      .hds-date-input__control:disabled {
        border-color: GrayText;
        color: GrayText;
        opacity: 1;
      }
    }
  </style>
`;

const partHtml = (part: DatePart): string => `
      <div class="hds-date-input__part" data-part="${part}">
        <label class="hds-date-input__part-label" for="${part}"></label>
        <input
          class="hds-date-input__control"
          id="${part}"
          type="text"
          inputmode="numeric"
        />
      </div>`;

export const html = (): string => `
  <fieldset class="hds-date-input">
    <legend class="hds-date-input__label" data-label></legend>
    <p class="hds-date-input__hint" id="hint" data-hint></p>
    <div class="hds-date-input__parts" data-parts>
      ${DATE_PARTS.dmy.map(partHtml).join("")}
    </div>
    <p class="hds-date-input__error" id="error" data-error></p>
  </fieldset>
`;

const Template = {
  render(): string {
    return `
      ${css()}
      ${html()}
    `;
  },

  update(root: ShadowRoot, state: DateInputState): void {
    const fieldset = find<HTMLFieldSetElement>(root, ".hds-date-input");
    const list = find<HTMLElement>(root, "[data-parts]");
    const parts = state.parts.map((part) =>
      find<HTMLElement>(root, `[data-part="${part}"]`),
    );

    // Taking out a focused field fires blur, which renders again. Blur first,
    // so that happens while every part is still in place.
    if (parts.some((part, index) => list.children[index] !== part)) {
      root.querySelector<HTMLElement>("input:focus")?.blur();
      list.replaceChildren(...parts);
    }

    find(root, "[data-label]").textContent = state.label;

    const describedBy = [
      syncHint(find<HTMLElement>(root, "[data-hint]"), state.hint),
      syncHint(find<HTMLElement>(root, "[data-error]"), state.message),
    ];
    setStringAttribute(
      fieldset,
      "aria-describedby",
      describedBy.filter(Boolean).join(" "),
    );

    for (const part of state.parts) {
      const input = find<HTMLInputElement>(root, `#${part}`);

      find(root, `label[for="${part}"]`).textContent = state.partLabels[part];
      input.disabled = state.disabled;
      input.required = state.required;
      input.setAttribute("aria-invalid", state.message ? "true" : "false");
      setStringAttribute(
        input,
        "autocomplete",
        state.autocomplete === "bday" ? `bday-${part}` : state.autocomplete,
      );
    }
  },
};

export default Template;
