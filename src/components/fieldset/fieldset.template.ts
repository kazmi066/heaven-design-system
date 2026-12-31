import {
  errorStyles,
  find,
  hintStyles,
  setStringAttribute,
  syncHint,
} from "../shared/field.js";
import type { FieldsetState } from "./fieldset.types.js";

export const css = (): string => `
  <style>
    :host {
      display: block;
    }

    :host([hidden]) {
      display: none;
    }

    .hds-fieldset {
      min-inline-size: 0;
      margin: 0;
      border: 0;
      padding: 0;
      font-family: var(--hds-font-family);
    }

    .hds-fieldset__label {
      padding: 0;
      color: var(--hds-color-text);
      font-size: var(--hds-font-size-base);
      font-weight: var(--hds-font-weight-semibold);
      line-height: var(--hds-line-height-snug);
    }

    .hds-fieldset__label:empty {
      display: none;
    }

    :host([required]) .hds-fieldset__label::after {
      content: " *" / "";
      color: var(--hds-color-text-danger);
    }

${hintStyles("hds-fieldset")}

${errorStyles("hds-fieldset")}

    .hds-fieldset__hint,
    .hds-fieldset__error {
      margin-block-start: var(--hds-space-2xs);
    }

    .hds-fieldset__content {
      display: grid;
      grid-template-columns: minmax(0, 1fr);
      gap: var(--hds-space-sm);
      margin-block-start: var(--hds-space-sm);
    }

    :host([inline]) .hds-fieldset__content {
      display: flex;
      flex-wrap: wrap;
      column-gap: var(--hds-space-lg);
    }
  </style>
`;

export const html = (): string => `
  <fieldset class="hds-fieldset">
    <legend class="hds-fieldset__label" data-label></legend>
    <p class="hds-fieldset__hint" id="hint" data-hint></p>
    <p class="hds-fieldset__error" id="error" data-error></p>
    <div class="hds-fieldset__content">
      <slot></slot>
    </div>
  </fieldset>
`;

const Template = {
  render(): string {
    return `
      ${css()}
      ${html()}
    `;
  },

  update(root: ShadowRoot, state: FieldsetState): void {
    const fieldset = find<HTMLFieldSetElement>(root, ".hds-fieldset");
    const label = find<HTMLElement>(root, "[data-label]");
    const hint = find<HTMLElement>(root, "[data-hint]");
    const error = find<HTMLElement>(root, "[data-error]");

    label.textContent = state.label;

    const describedBy = [
      syncHint(hint, state.hint),
      syncHint(error, state.errorMessage),
    ];
    setStringAttribute(
      fieldset,
      "aria-describedby",
      describedBy.filter(Boolean).join(" "),
    );
  },
};

export default Template;
