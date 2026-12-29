import {
  errorStyles,
  find,
  hintStyles,
  setStringAttribute,
  syncFieldValidity,
  syncHint,
} from "../shared/field.js";
import type {
  TextareaInputState,
  TextareaInputTemplateArgs,
} from "./textarea-input.types.js";

export const css = (): string => `
  <style>
    :host {
      display: block;
    }

    :host([hidden]) {
      display: none;
    }

    .hds-textarea-input {
      position: relative;
      display: grid;
      gap: var(--hds-space-2xs);
      font-family: var(--hds-font-family);
    }

    .hds-textarea-input__label {
      color: var(--hds-color-text);
      font-size: var(--hds-font-size-sm);
      font-weight: var(--hds-font-weight-semibold);
      line-height: var(--hds-line-height-normal);
    }

    :host([required]) .hds-textarea-input__label::after {
      content: " *" / "";
      color: var(--hds-color-text-danger);
    }

${hintStyles("hds-textarea-input")}

    .hds-textarea-input__control {
      display: block;
      box-sizing: border-box;
      inline-size: 100%;
      min-inline-size: 0;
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
      line-height: var(--hds-line-height-normal);
      resize: vertical;

      &::placeholder {
        color: var(--hds-color-text-weak);
        opacity: 1;
      }

      &:focus-visible {
        border-color: var(--hds-color-focus);
        outline: 2px solid var(--hds-color-focus);
        outline-offset: -1px;
        box-shadow: 0 0 0 5px
          color-mix(in oklab, var(--hds-color-focus) 22%, transparent);
      }

      &:user-invalid,
      &[aria-invalid="true"] {
        border-color: var(--hds-color-text-danger);
      }

      &:user-invalid:focus-visible,
      &[aria-invalid="true"]:focus-visible {
        outline-color: var(--hds-color-text-danger);
        box-shadow: 0 0 0 5px
          color-mix(in oklab, var(--hds-color-text-danger) 22%, transparent);
      }

      &:read-only {
        background: var(--hds-color-neutral-soft);
      }

      &:disabled {
        background: var(--hds-color-surface-hover);
        color: var(--hds-color-text-weak);
        box-shadow: none;
        cursor: not-allowed;
        opacity: 0.6;
      }
    }

    :host([auto-grow]) .hds-textarea-input__control {
      field-sizing: content;
      block-size: auto;
      min-block-size: 3lh;
      max-block-size: 12lh;
    }

    .hds-textarea-input__counter {
      margin: 0;
      color: var(--hds-color-text-weak);
      font-size: var(--hds-font-size-sm);
      font-variant-numeric: tabular-nums;
      line-height: var(--hds-line-height-normal);
      text-align: end;
    }

    .hds-textarea-input__counter:empty {
      display: none;
    }

    .hds-textarea-input__status {
      position: absolute;
      inline-size: 1px;
      block-size: 1px;
      overflow: hidden;
      clip-path: inset(50%);
      white-space: nowrap;
    }

${errorStyles("hds-textarea-input")}

    .hds-textarea-input__label:empty {
      display: none;
    }

    @media (hover: hover) {
      .hds-textarea-input__control:hover:not(:disabled) {
        border-color: var(--hds-color-text);
      }

      .hds-textarea-input__control:hover:not(
          :disabled,
          :read-only,
          :focus-visible
        ) {
        background: var(--hds-color-surface-hover);
      }
    }

    @media (prefers-reduced-motion: no-preference) {
      .hds-textarea-input__control {
        transition-property: background-color, border-color, box-shadow;
        transition-duration: var(--hds-duration-normal);
        transition-timing-function: var(--hds-ease-out);
      }
    }

    @media (forced-colors: active) {
      .hds-textarea-input__control:disabled {
        border-color: GrayText;
        color: GrayText;
        opacity: 1;
      }
    }
  </style>
`;

export const html = ({
  controlId = "hds-textarea-input-control",
  hintId = "hds-textarea-input-hint",
  errorId = "hds-textarea-input-error",
  counterId = "hds-textarea-input-counter",
}: TextareaInputTemplateArgs = {}): string => `
  <div class="hds-textarea-input">
    <label
      class="hds-textarea-input__label"
      for="${controlId}"
      data-label
    ></label>
    <p
      class="hds-textarea-input__hint"
      id="${hintId}"
      data-hint
    ></p>
    <textarea
      class="hds-textarea-input__control"
      id="${controlId}"
      rows="3"
    ></textarea>
    <p class="hds-textarea-input__counter" aria-hidden="true" data-counter></p>
    <span
      class="hds-textarea-input__status"
      id="${counterId}"
      role="status"
      data-counter-status
    ></span>
    <p
      class="hds-textarea-input__error"
      id="${errorId}"
      data-error
    ></p>
  </div>
`;

const Template = {
  render(args: TextareaInputTemplateArgs = {}): string {
    return `
      ${css()}
      ${html(args)}
    `;
  },

  update(root: ShadowRoot, state: TextareaInputState): void {
    const label = find<HTMLLabelElement>(root, "[data-label]");
    const hint = find<HTMLElement>(root, "[data-hint]");
    const textarea = find<HTMLTextAreaElement>(
      root,
      ".hds-textarea-input__control",
    );
    const error = find<HTMLElement>(root, "[data-error]");
    const counter = find<HTMLElement>(root, "[data-counter]");
    const status = find<HTMLElement>(root, "[data-counter-status]");

    label.textContent = state.label;
    const hintId = syncHint(hint, state.hint);

    textarea.rows = state.rows;
    textarea.disabled = state.disabled;
    textarea.readOnly = state.readonly;
    textarea.required = state.required;

    setStringAttribute(textarea, "name", state.name);
    setStringAttribute(textarea, "placeholder", state.placeholder);
    setStringAttribute(textarea, "autocomplete", state.autocomplete);
    setStringAttribute(textarea, "maxlength", state.maxlength);
    setStringAttribute(textarea, "minlength", state.minlength);
    setStringAttribute(textarea, "wrap", state.wrap);
    setStringAttribute(textarea, "enterkeyhint", state.enterkeyhint);
    setStringAttribute(textarea, "autocapitalize", state.autocapitalize);
    setStringAttribute(textarea, "spellcheck", state.spellcheck);
    setStringAttribute(
      textarea,
      "aria-label",
      state.label ? "" : state.ariaLabel,
    );

    counter.textContent = state.counter;

    if (state.announceCounter && status.textContent !== state.counter) {
      status.textContent = state.counter;
    }

    const descriptions = [hintId, state.counter ? status.id : ""];
    syncFieldValidity(
      textarea,
      error,
      state.errorMessage,
      descriptions.filter(Boolean).join(" "),
    );
  },
};

export default Template;
