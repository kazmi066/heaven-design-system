import {
  errorStyles,
  find,
  hintStyles,
  setStringAttribute,
  syncFieldValidity,
  syncHint,
} from "../shared/field.js";
import type {
  FileInputState,
  FileInputTemplateArgs,
} from "./file-input.types.js";

export const css = (): string => `
  <style>
    :host {
      display: block;
    }

    :host([hidden]) {
      display: none;
    }

    .hds-file-input {
      display: grid;
      grid-template-columns: minmax(0, 1fr);
      gap: var(--hds-space-2xs);
      font-family: var(--hds-font-family);
    }

    .hds-file-input__label {
      color: var(--hds-color-text);
      font-size: var(--hds-font-size-sm);
      font-weight: var(--hds-font-weight-semibold);
      line-height: var(--hds-line-height-normal);
    }

    .hds-file-input__label:empty {
      display: none;
    }

    :host([required]) .hds-file-input__label::after {
      content: " *" / "";
      color: var(--hds-color-text-danger);
    }

${hintStyles("hds-file-input")}

    .hds-file-input__control {
      --_padding: var(--hds-space-2xs);
      box-sizing: border-box;
      inline-size: 100%;
      min-inline-size: 0;
      min-block-size: 2.75rem;
      margin: 0;
      border: 1px var(--hds-border-style-solid) var(--hds-color-border-control);
      border-radius: var(--hds-radius-lg);
      padding: var(--_padding);
      background: var(--hds-color-surface);
      color: var(--hds-color-text);
      box-shadow: var(--hds-shadow-sm);
      font: inherit;
      font-size: var(--hds-font-size-sm);
      line-height: var(--hds-line-height-normal);
      cursor: pointer;

      &::file-selector-button {
        box-sizing: border-box;
        min-block-size: 2.25rem;
        margin: 0;
        margin-inline-end: var(--hds-space-sm);
        border: 1px var(--hds-border-style-solid) transparent;
        border-radius: calc(var(--hds-radius-lg) - var(--_padding));
        padding-block: var(--hds-space-2xs);
        padding-inline: var(--hds-space-md);
        background: var(--hds-color-accent-soft);
        color: var(--hds-color-text-on-accent-soft);
        font: inherit;
        font-weight: var(--hds-font-weight-semibold);
        cursor: inherit;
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

      &:disabled {
        background: var(--hds-color-surface-hover);
        color: var(--hds-color-text-weak);
        box-shadow: none;
        cursor: not-allowed;
        opacity: 0.6;
      }
    }

    .hds-file-input__files {
      margin: 0;
      padding: 0;
      color: var(--hds-color-text-weak);
      font-size: var(--hds-font-size-sm);
      line-height: var(--hds-line-height-normal);
      list-style: none;
      overflow-wrap: anywhere;
    }

    .hds-file-input__files:empty {
      display: none;
    }

${errorStyles("hds-file-input")}

    @media (hover: hover) {
      .hds-file-input__control:hover:not(:disabled) {
        border-color: var(--hds-color-text);

        &::file-selector-button {
          background: color-mix(
            in oklab,
            var(--hds-color-accent-soft) 88%,
            var(--hds-color-accent-strong)
          );
        }
      }
    }

    @media (prefers-reduced-motion: no-preference) {
      .hds-file-input__control,
      .hds-file-input__control::file-selector-button {
        transition-property: background-color, border-color, box-shadow;
        transition-duration: var(--hds-duration-normal);
        transition-timing-function: var(--hds-ease-out);
      }
    }

    @media (forced-colors: active) {
      .hds-file-input__control::file-selector-button {
        border-color: ButtonText;
      }

      .hds-file-input__control:disabled {
        border-color: GrayText;
        color: GrayText;
        opacity: 1;

        &::file-selector-button {
          border-color: GrayText;
          color: GrayText;
        }
      }
    }
  </style>
`;

export const html = ({
  controlId = "hds-file-input-control",
  hintId = "hds-file-input-hint",
  errorId = "hds-file-input-error",
}: FileInputTemplateArgs = {}): string => `
  <div class="hds-file-input">
    <label
      class="hds-file-input__label"
      for="${controlId}"
      data-label
    ></label>
    <p
      class="hds-file-input__hint"
      id="${hintId}"
      data-hint
    ></p>
    <input
      class="hds-file-input__control"
      id="${controlId}"
      type="file"
    />
    <ul class="hds-file-input__files" role="list" data-files></ul>
    <p
      class="hds-file-input__error"
      id="${errorId}"
      data-error
    ></p>
  </div>
`;

// The browser shows one file by name, but several only as a count.
const fileNames = (files: FileList | null): string[] =>
  files && files.length > 1 ? Array.from(files, (file) => file.name) : [];

const Template = {
  render(args: FileInputTemplateArgs = {}): string {
    return `
      ${css()}
      ${html(args)}
    `;
  },

  update(root: ShadowRoot, state: FileInputState): void {
    const label = find<HTMLLabelElement>(root, "[data-label]");
    const hint = find<HTMLElement>(root, "[data-hint]");
    const input = find<HTMLInputElement>(root, ".hds-file-input__control");
    const files = find<HTMLUListElement>(root, "[data-files]");
    const error = find<HTMLElement>(root, "[data-error]");

    label.textContent = state.label;
    const hintId = syncHint(hint, state.hint);

    input.multiple = state.multiple;
    input.disabled = state.disabled;
    input.required = state.required;

    setStringAttribute(input, "name", state.name);
    setStringAttribute(input, "accept", state.accept);
    setStringAttribute(input, "aria-label", state.label ? "" : state.ariaLabel);

    files.replaceChildren(
      ...fileNames(input.files).map((name) => {
        const item = document.createElement("li");
        item.textContent = name;
        return item;
      }),
    );

    syncFieldValidity(input, error, state.errorMessage, hintId);
  },
};

export default Template;
