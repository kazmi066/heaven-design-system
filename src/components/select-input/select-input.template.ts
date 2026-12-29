import {
  errorStyles,
  find,
  hintStyles,
  setStringAttribute,
  syncFieldValidity,
  syncHint,
} from "../shared/field.js";
import type {
  SelectEntry,
  SelectInputState,
  SelectInputTemplateArgs,
  SelectOption,
} from "./select-input.types.js";

const buildOption = (option: SelectOption): HTMLOptionElement => {
  const element = document.createElement("option");
  element.value = option.value;
  element.textContent = option.label;
  element.disabled = Boolean(option.disabled);
  element.defaultSelected = Boolean(option.selected);
  return element;
};

const buildEntries = (placeholder: string, entries: SelectEntry[]): Node[] => {
  const nodes: Node[] = [];

  if (placeholder) {
    const placeholderOption = document.createElement("option");
    placeholderOption.value = "";
    placeholderOption.textContent = placeholder;
    placeholderOption.hidden = true;
    nodes.push(placeholderOption);
  }

  for (const entry of entries) {
    if (entry.kind === "divider") {
      nodes.push(document.createElement("hr"));
    } else if (entry.kind === "group") {
      const group = document.createElement("optgroup");
      group.label = entry.label;
      group.disabled = Boolean(entry.disabled);
      for (const option of entry.options) {
        group.append(buildOption(option));
      }
      nodes.push(group);
    } else {
      nodes.push(buildOption(entry));
    }
  }

  return nodes;
};

export const css = (): string => `
  <style>
    :host {
      display: block;
    }

    :host([hidden]) {
      display: none;
    }

    .hds-select-input {
      display: grid;
      gap: var(--hds-space-2xs);
      font-family: var(--hds-font-family);
    }

    .hds-select-input__label {
      color: var(--hds-color-text);
      font-size: var(--hds-font-size-sm);
      font-weight: var(--hds-font-weight-semibold);
      line-height: var(--hds-line-height-normal);
    }

    :host([required]) .hds-select-input__label::after {
      content: " *" / "";
      color: var(--hds-color-text-danger);
    }

${hintStyles("hds-select-input")}

    .hds-select-input__control {
      box-sizing: border-box;
      inline-size: 100%;
      min-inline-size: 0;
      min-block-size: 2.75rem;
      margin: 0;
      border: 1px var(--hds-border-style-solid) var(--hds-color-border-control);
      border-radius: var(--hds-radius-lg);
      padding-block: var(--hds-space-xs);
      padding-inline: var(--hds-space-sm)
        calc(var(--hds-space-sm) + 1rem + var(--hds-space-xs));
      background: var(--hds-color-surface);
      color: var(--hds-color-text);
      box-shadow: var(--hds-shadow-sm);
      font: inherit;
      /* Never below 16px, so iOS does not zoom the page on focus. */
      font-size: max(1rem, 1em);
      line-height: var(--hds-line-height-normal);
      appearance: none;
      -webkit-appearance: none;
      cursor: pointer;

      &:has(> option[value=""]:checked) {
        color: var(--hds-color-text-weak);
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

    .hds-select-input__wrapper {
      position: relative;
      display: block;
    }

    .hds-select-input__chevron {
      position: absolute;
      inset-block-start: 50%;
      inset-inline-end: var(--hds-space-sm);
      inline-size: 1rem;
      block-size: 1rem;
      pointer-events: none;
      color: var(--hds-color-text-weak);
      translate: 0 -50%;
    }

    .hds-select-input__control:open ~ .hds-select-input__chevron {
      rotate: 180deg;
    }

    @supports (appearance: base-select) {
      @media (hover: hover) and (pointer: fine) {
        .hds-select-input__control,
        .hds-select-input__control::picker(select) {
          appearance: base-select;
        }

        .hds-select-input__control {
          display: flex;
          align-items: center;
        }

        .hds-select-input__control::picker-icon {
          display: none;
        }

        .hds-select-input__control::picker(select) {
          min-inline-size: anchor-size(width);
          margin-block: var(--hds-space-2xs);
          border: 1px var(--hds-border-style-solid) var(--hds-color-border);
          border-radius: calc(var(--hds-radius-xl) + var(--hds-space-2xs));
          padding: var(--hds-space-2xs);
          background: var(--hds-color-surface);
          color: var(--hds-color-text);
          box-shadow: var(--hds-shadow-lg);
          opacity: 0;
        }

        .hds-select-input__control:open::picker(select) {
          opacity: 1;

          @starting-style {
            opacity: 0;
          }
        }

        .hds-select-input__control optgroup {
          margin-block-start: var(--hds-space-2xs);
          font-size: var(--hds-font-size-xs);
          font-weight: var(--hds-font-weight-semibold);
          color: var(--hds-color-text-weak);
        }

        .hds-select-input__control hr {
          border: 0;
          border-block-start: 1px var(--hds-border-style-solid)
            var(--hds-color-border);
          margin-block: var(--hds-space-2xs);
        }

        .hds-select-input__control option {
          gap: var(--hds-space-xs);
          border-radius: var(--hds-radius-xl);
          padding-block: var(--hds-space-xs);
          padding-inline: var(--hds-space-sm);
          color: var(--hds-color-text);
          font-size: var(--hds-font-size-base);
          font-weight: var(--hds-font-weight-regular);
          cursor: pointer;

          &:hover,
          &:focus-visible {
            background: var(--hds-color-neutral-soft);
          }

          &:focus-visible {
            outline: 2px solid var(--hds-color-focus);
            outline-offset: -2px;
          }

          &:checked {
            background: var(--hds-color-accent-soft);
            color: var(--hds-color-text-on-accent-soft);
            font-weight: var(--hds-font-weight-semibold);
          }

          &:disabled {
            color: var(--hds-color-text-weak);
            cursor: not-allowed;
            opacity: 0.6;
          }

          &::checkmark {
            order: 1;
            margin-inline-start: auto;
            color: currentColor;
          }
        }
      }
    }

${errorStyles("hds-select-input")}

    .hds-select-input__label:empty {
      display: none;
    }

    @media (hover: hover) {
      .hds-select-input__control:hover:not(:disabled) {
        border-color: var(--hds-color-text);
      }

      .hds-select-input__control:hover:not(:disabled, :focus-visible) {
        background: var(--hds-color-surface-hover);
      }

      .hds-select-input__control:hover:not(:disabled) ~ .hds-select-input__chevron {
        color: var(--hds-color-text);
      }
    }

    @media (prefers-reduced-motion: no-preference) {
      .hds-select-input__control {
        transition-property: background-color, border-color, box-shadow;
        transition-duration: var(--hds-duration-normal);
        transition-timing-function: var(--hds-ease-out);
      }

      .hds-select-input__chevron {
        transition-property: color, rotate;
        transition-duration: var(--hds-duration-normal);
        transition-timing-function: var(--hds-ease-out);
      }

      @supports (appearance: base-select) {
        @media (hover: hover) and (pointer: fine) {
          .hds-select-input__control::picker(select) {
            scale: 0.96;
            translate: 0 -0.25rem;
            transform-origin: top;
            transition-property: opacity, scale, translate, overlay, display;
            transition-duration: var(--hds-duration-slow);
            transition-timing-function: var(--hds-ease-out);
            transition-behavior: allow-discrete;
          }

          .hds-select-input__control:open::picker(select) {
            scale: 1;
            translate: 0 0;

            @starting-style {
              scale: 0.96;
              translate: 0 -0.25rem;
            }
          }

          .hds-select-input__control option {
            transition: background-color var(--hds-duration-fast)
              var(--hds-ease-out);
          }
        }
      }
    }

    @media (forced-colors: active) {
      .hds-select-input__control:disabled {
        border-color: GrayText;
        color: GrayText;
        opacity: 1;
      }

      @supports (appearance: base-select) {
        .hds-select-input__control option:checked {
          forced-color-adjust: none;
          background: Highlight;
          color: HighlightText;
        }
      }
    }
  </style>
`;

export const html = ({
  controlId = "hds-select-input-control",
  hintId = "hds-select-input-hint",
  errorId = "hds-select-input-error",
}: SelectInputTemplateArgs = {}): string => `
  <div class="hds-select-input">
    <label
      class="hds-select-input__label"
      for="${controlId}"
      data-label
    ></label>
    <p
      class="hds-select-input__hint"
      id="${hintId}"
      data-hint
    ></p>
    <div class="hds-select-input__wrapper">
      <select
        class="hds-select-input__control"
        id="${controlId}"
      ></select>
      <svg
        class="hds-select-input__chevron"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="2"
        stroke-linecap="round"
        stroke-linejoin="round"
        aria-hidden="true"
      >
        <polyline points="6 9 12 15 18 9"></polyline>
      </svg>
    </div>
    <p
      class="hds-select-input__error"
      id="${errorId}"
      data-error
    ></p>
  </div>
`;

const Template = {
  render(args: SelectInputTemplateArgs = {}): string {
    return `
      ${css()}
      ${html(args)}
    `;
  },

  syncOptions(
    root: ShadowRoot,
    placeholder: string,
    entries: SelectEntry[],
    preferredValue: string | null,
  ): void {
    const select = find<HTMLSelectElement>(root, ".hds-select-input__control");
    const previousValue = select.options.length > 0 ? select.value : null;

    select.replaceChildren(...buildEntries(placeholder, entries));

    const targetValue =
      preferredValue !== null
        ? preferredValue
        : previousValue !== null
          ? previousValue
          : null;

    if (targetValue !== null) {
      const hasMatch = Array.from(select.options).some(
        (opt) => opt.value === targetValue,
      );
      if (hasMatch) {
        select.value = targetValue;
      }
    }
  },

  update(root: ShadowRoot, state: SelectInputState): void {
    const label = find<HTMLLabelElement>(root, "[data-label]");
    const hint = find<HTMLElement>(root, "[data-hint]");
    const select = find<HTMLSelectElement>(root, ".hds-select-input__control");
    const error = find<HTMLElement>(root, "[data-error]");

    label.textContent = state.label;
    const hintId = syncHint(hint, state.hint);

    select.disabled = state.disabled;
    select.required = state.required;

    setStringAttribute(select, "name", state.name);
    setStringAttribute(select, "autocomplete", state.autocomplete);
    setStringAttribute(
      select,
      "aria-label",
      state.label ? "" : state.ariaLabel,
    );

    syncFieldValidity(select, error, state.errorMessage, hintId);
  },
};

export default Template;
