import {
  errorStyles,
  find,
  hintStyles,
  setStringAttribute,
  syncFieldValidity,
  syncHint,
} from "../shared/field.js";
import { fieldBoxStyles } from "../shared/text-field.js";
import type { ComboboxOption, ComboboxState } from "./combobox.types.js";

const CHEVRON_MASK =
  "url('data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 24 24%22 fill=%22none%22 stroke=%22%23000%22 stroke-width=%222.5%22 stroke-linecap=%22round%22 stroke-linejoin=%22round%22%3E%3Cpath d=%22m6 9 6 6 6-6%22/%3E%3C/svg%3E')";

const CHECK_MASK =
  "url('data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 24 24%22 fill=%22none%22 stroke=%22%23000%22 stroke-width=%222.5%22 stroke-linecap=%22round%22 stroke-linejoin=%22round%22%3E%3Cpath d=%22m5 12 5 5 9-10%22/%3E%3C/svg%3E')";

export const css = (): string => `
  <style>
    :host {
      display: block;
    }

    :host([hidden]) {
      display: none;
    }

    .hds-combobox {
      display: grid;
      gap: var(--hds-space-2xs);
      font-family: var(--hds-font-family);
    }

${hintStyles("hds-combobox")}

${fieldBoxStyles("hds-combobox")}

${errorStyles("hds-combobox")}

    .hds-combobox__field {
      anchor-name: --field;
      cursor: text;

      &::after {
        content: "";
        flex: none;
        inline-size: 1rem;
        block-size: 1rem;
        background: var(--hds-color-text-weak);
        mask: ${CHEVRON_MASK} center / contain no-repeat;
        pointer-events: none;
      }

      &:has([aria-expanded="true"])::after {
        rotate: 180deg;
      }
    }

    .hds-combobox__control {
      text-overflow: ellipsis;
    }

    .hds-combobox__popup {
      flex-direction: column;
      box-sizing: border-box;
      max-block-size: min(18rem, 60dvb);
      margin: auto;
      border: 1px var(--hds-border-style-solid) var(--hds-color-border);
      border-radius: calc(var(--hds-radius-xl) + var(--hds-space-2xs));
      padding: 0;
      background: var(--hds-color-surface);
      color: var(--hds-color-text);
      box-shadow: var(--hds-shadow-lg);
      font-family: var(--hds-font-family);
      font-size: var(--hds-font-size-base);
      line-height: var(--hds-line-height-snug);
      overflow: hidden;
      opacity: 0;

      &:popover-open {
        display: flex;
        opacity: 1;
      }
    }

    .hds-combobox__list {
      min-block-size: 0;
      padding: var(--hds-space-2xs);
      overflow-y: auto;
      overscroll-behavior: contain;

      &:empty {
        display: none;
      }
    }

    @supports (position-area: block-end) {
      .hds-combobox__popup {
        inset: auto;
        inline-size: anchor-size(inline);
        margin-block: var(--hds-space-2xs);
        margin-inline: 0;
        position-anchor: --field;
        position-area: block-end;
        position-try-fallbacks:
          flip-block,
          --shrink,
          --shrink flip-block;
      }
    }

    /* When the list fits on neither side, it scrolls instead of covering the
       field. The minimum rejects a side with no room at all. */
    @position-try --shrink {
      position-area: block-end;
      min-block-size: 6rem;
      max-block-size: calc(100% - 2 * var(--hds-space-2xs));
    }

    .hds-combobox__option {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: var(--hds-space-xs);
      box-sizing: border-box;
      min-block-size: 2.75rem;
      border-radius: var(--hds-radius-xl);
      padding-block: var(--hds-space-xs);
      padding-inline: var(--hds-space-sm);
      overflow-wrap: anywhere;
      cursor: pointer;

      &[data-active] {
        outline: 2px solid var(--hds-color-focus);
        outline-offset: -2px;
        background: var(--hds-color-neutral-soft);
      }

      &[aria-selected="true"] {
        font-weight: var(--hds-font-weight-semibold);

        &::after {
          content: "";
          flex: none;
          inline-size: 1.25rem;
          block-size: 1.25rem;
          background: currentColor;
          mask: ${CHECK_MASK} center / contain no-repeat;
        }
      }

      &[aria-disabled="true"] {
        opacity: 0.55;
        cursor: not-allowed;
      }
    }

    .hds-combobox__empty {
      margin: 0;
      padding: var(--hds-space-md);
      color: var(--hds-color-text-weak);
    }

    .hds-combobox__empty[hidden] {
      display: none;
    }

    .hds-combobox__status {
      position: absolute;
      inline-size: 1px;
      block-size: 1px;
      overflow: hidden;
      clip-path: inset(50%);
      white-space: nowrap;
    }

    @media (hover: hover) {
      .hds-combobox__option:hover:not([aria-disabled="true"]) {
        background: var(--hds-color-neutral-soft);
      }
    }

    @media (prefers-reduced-motion: no-preference) {
      .hds-combobox__field::after {
        transition: rotate var(--hds-duration-normal) var(--hds-ease-out);
      }

      .hds-combobox__popup {
        translate: 0 -0.25rem;
        transition-property: opacity, translate, display, overlay;
        transition-duration: var(--hds-duration-normal);
        transition-timing-function: var(--hds-ease-out);
        transition-behavior: allow-discrete;

        &:popover-open {
          translate: 0 0;

          @starting-style {
            opacity: 0;
            translate: 0 -0.25rem;
          }
        }
      }
    }

    @media (forced-colors: active) {
      .hds-combobox__field::after,
      .hds-combobox__option[aria-selected="true"]::after {
        forced-color-adjust: none;
        background: CanvasText;
      }

      .hds-combobox__popup {
        border-color: CanvasText;
      }

      .hds-combobox__option[aria-disabled="true"] {
        color: GrayText;
        opacity: 1;
      }
    }
  </style>
`;

export const html = (): string => `
  <div class="hds-combobox">
    <label class="hds-combobox__label" for="control" data-label></label>
    <p class="hds-combobox__hint" id="hint" data-hint></p>
    <div class="hds-combobox__field" data-field>
      <input
        class="hds-combobox__control"
        id="control"
        type="text"
        role="combobox"
        aria-autocomplete="list"
        aria-controls="list"
        aria-expanded="false"
        autocapitalize="none"
        autocorrect="off"
        spellcheck="false"
      />
    </div>
    <div class="hds-combobox__popup" popover="manual" data-popup>
      <div class="hds-combobox__list" id="list" role="listbox" tabindex="-1" data-list></div>
      <p class="hds-combobox__empty" data-empty hidden></p>
    </div>
    <span class="hds-combobox__status" role="status" data-status></span>
    <p class="hds-combobox__error" id="error" data-error></p>
  </div>
`;

const Template = {
  render(): string {
    return `${css()}${html()}`;
  },

  update(root: ParentNode, state: ComboboxState): void {
    const input = find<HTMLInputElement>(root, "#control");
    const name = state.label || state.ariaLabel;

    find<HTMLElement>(root, "[data-label]").textContent = state.label;
    find<HTMLElement>(root, "[data-empty]").textContent = state.emptyLabel;
    const hintId = syncHint(find<HTMLElement>(root, "[data-hint]"), state.hint);

    input.disabled = state.disabled;
    input.required = state.required;
    setStringAttribute(input, "name", state.name);
    setStringAttribute(input, "placeholder", state.placeholder);
    input.setAttribute("autocomplete", state.autocomplete || "off");
    setStringAttribute(input, "aria-label", state.label ? "" : state.ariaLabel);
    setStringAttribute(find(root, "[data-list]"), "aria-label", name);

    syncFieldValidity(
      input,
      find<HTMLElement>(root, "[data-error]"),
      state.errorMessage,
      hintId,
      false,
      state.problem,
    );
  },

  updateList(
    root: ParentNode,
    options: readonly ComboboxOption[],
    selected: string | null,
  ): void {
    find(root, "[data-list]").replaceChildren(
      ...options.map((option, index) => {
        const element = document.createElement("div");
        element.className = "hds-combobox__option";
        element.id = `option-${index}`;
        element.role = "option";
        element.ariaSelected = String(option.value === selected);
        element.textContent = option.label;

        if (option.disabled) {
          element.ariaDisabled = "true";
        }

        return element;
      }),
    );
    find<HTMLElement>(root, "[data-empty]").hidden = options.length > 0;
  },
};

export default Template;
