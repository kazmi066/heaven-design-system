import {
  errorStyles,
  find,
  hintStyles,
  setStringAttribute,
  syncFieldValidity,
  syncHint,
} from "../shared/field.js";
import { fieldBoxStyles } from "../shared/text-field.js";
import type {
  TextInputState,
  TextInputTemplateArgs,
} from "./text-input.types.js";

export const css = (): string => `
  <style>
    :host {
      display: block;
    }

    :host([hidden]) {
      display: none;
    }

    .hds-text-input {
      display: grid;
      gap: var(--hds-space-2xs);
      font-family: var(--hds-font-family);
    }

    .hds-text-input__header {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: space-between;
      gap: var(--hds-space-xs);
    }

${hintStyles("hds-text-input")}

${fieldBoxStyles("hds-text-input")}

    :host([auto-size]) .hds-text-input__field {
      inline-size: fit-content;
      max-inline-size: 100%;
    }

    :host([auto-size]) .hds-text-input__control {
      field-sizing: content;
      inline-size: auto;
      min-inline-size: 12ch;
      max-inline-size: 100%;
    }

    ::slotted([slot="start"]),
    ::slotted([slot="end"]) {
      flex: none;
      color: var(--hds-color-text-weak);
    }

    .hds-text-input__toggle {
      display: inline-flex;
      align-items: center;
      gap: var(--hds-space-2xs);
      margin-inline-start: auto;
      min-block-size: 1.5rem;
      margin-block: 0;
      border: 1px var(--hds-border-style-solid) transparent;
      border-radius: var(--hds-radius-full);
      padding-block: 0;
      padding-inline: var(--hds-space-xs);
      background: transparent;
      color: var(--hds-color-text-weak);
      font-family: inherit;
      font-size: var(--hds-font-size-sm);
      font-weight: var(--hds-font-weight-medium);
      line-height: var(--hds-line-height-tight);
      cursor: pointer;

      &:focus-visible {
        outline: 2px solid var(--hds-color-focus);
        outline-offset: 2px;
      }

      &:disabled {
        cursor: not-allowed;
        opacity: 0.6;
      }
    }

    @media (pointer: coarse) {
      .hds-text-input__toggle {
        min-block-size: 2.75rem;
        padding-inline: var(--hds-space-sm);
      }
    }

    .hds-text-input__toggle[hidden],
    .hds-text-input__toggle-icon[hidden] {
      display: none;
    }

    .hds-text-input__toggle-icon {
      inline-size: 1rem;
      block-size: 1rem;
    }

${errorStyles("hds-text-input")}

    @media (hover: hover) {
      .hds-text-input__toggle:hover:not(:disabled) {
        background: var(--hds-color-neutral-soft);
        color: var(--hds-color-text);
      }
    }

    @media (prefers-reduced-motion: no-preference) {
      .hds-text-input__toggle {
        transition-property: background-color, color, scale;
        transition-duration: var(--hds-duration-normal);
        transition-timing-function: var(--hds-ease-out);

        &:active:not(:disabled) {
          scale: 0.96;
        }
      }
    }

    @media (forced-colors: active) {
      .hds-text-input__toggle:disabled {
        border-color: GrayText;
        color: GrayText;
        opacity: 1;
      }
    }
  </style>
`;

export const html = ({
  controlId = "hds-text-input-control",
  hintId = "hds-text-input-hint",
  errorId = "hds-text-input-error",
}: TextInputTemplateArgs = {}): string => `
  <div class="hds-text-input">
    <div class="hds-text-input__header">
      <label
        class="hds-text-input__label"
        for="${controlId}"
        data-label
      ></label>
      <button
        class="hds-text-input__toggle"
        type="button"
        data-password-toggle
        aria-controls="${controlId}"
        aria-pressed="false"
        aria-label="Show password"
        hidden
      >
        <span data-toggle-label>Show</span>
        <svg
          class="hds-text-input__toggle-icon"
          data-icon-show
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
          stroke-linecap="round"
          stroke-linejoin="round"
          aria-hidden="true"
        >
          <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7z"></path>
          <circle cx="12" cy="12" r="3"></circle>
        </svg>
        <svg
          class="hds-text-input__toggle-icon"
          data-icon-hide
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
          stroke-linecap="round"
          stroke-linejoin="round"
          aria-hidden="true"
          hidden
        >
          <path d="M3 3l18 18"></path>
          <path d="M10.6 10.6a3 3 0 0 0 4.2 4.2"></path>
          <path d="M6.1 6.1C3.9 7.6 2 12 2 12s3.5 7 10 7a9.8 9.8 0 0 0 4.4-1"></path>
          <path d="M10.9 5.1A10.3 10.3 0 0 1 12 5c6.5 0 10 7 10 7a18.3 18.3 0 0 1-3.3 3.9"></path>
        </svg>
      </button>
    </div>
    <p
      class="hds-text-input__hint"
      id="${hintId}"
      data-hint
    ></p>
    <div class="hds-text-input__field">
      <slot name="start"></slot>
      <input
        class="hds-text-input__control"
        id="${controlId}"
        type="text"
      />
      <slot name="end"></slot>
    </div>
    <p
      class="hds-text-input__error"
      id="${errorId}"
      data-error
    ></p>
  </div>
`;

const Template = {
  render(args: TextInputTemplateArgs = {}): string {
    return `
      ${css()}
      ${html(args)}
    `;
  },

  update(root: ShadowRoot, state: TextInputState): void {
    const label = find<HTMLLabelElement>(root, "[data-label]");
    const hint = find<HTMLElement>(root, "[data-hint]");
    const toggle = find<HTMLButtonElement>(root, "[data-password-toggle]");
    const toggleLabel = find<HTMLElement>(root, "[data-toggle-label]");
    const showIcon = find<SVGElement>(root, "[data-icon-show]");
    const hideIcon = find<SVGElement>(root, "[data-icon-hide]");
    const input = find<HTMLInputElement>(root, ".hds-text-input__control");
    const error = find<HTMLElement>(root, "[data-error]");

    label.textContent = state.label;
    const hintId = syncHint(hint, state.hint);

    const isPassword = state.type === "password";
    const passwordVisible = isPassword && state.passwordVisible;

    toggle.hidden = !isPassword;
    toggle.disabled = state.disabled;
    toggle.setAttribute("aria-pressed", String(passwordVisible));
    toggleLabel.textContent = passwordVisible ? "Hide" : "Show";
    showIcon.toggleAttribute("hidden", passwordVisible);
    hideIcon.toggleAttribute("hidden", !passwordVisible);
    setStringAttribute(toggle, "aria-controls", input.id);

    input.type = passwordVisible ? "text" : state.type;
    input.disabled = state.disabled;
    input.readOnly = state.readonly;
    input.required = state.required;

    setStringAttribute(input, "name", state.name);
    setStringAttribute(input, "placeholder", state.placeholder);
    setStringAttribute(input, "autocomplete", state.autocomplete);
    setStringAttribute(input, "inputmode", state.inputmode);
    setStringAttribute(input, "pattern", state.pattern);
    setStringAttribute(input, "minlength", state.minlength);
    setStringAttribute(input, "maxlength", state.maxlength);
    setStringAttribute(input, "enterkeyhint", state.enterkeyhint);
    setStringAttribute(input, "autocapitalize", state.autocapitalize);
    setStringAttribute(input, "spellcheck", state.spellcheck);
    setStringAttribute(input, "aria-label", state.label ? "" : state.ariaLabel);

    syncFieldValidity(input, error, state.errorMessage, hintId);
  },
};

export default Template;
