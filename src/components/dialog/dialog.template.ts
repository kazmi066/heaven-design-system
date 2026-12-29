import { find, setStringAttribute } from "../shared/field.js";
import type { DialogState } from "./dialog.types.js";

const CLOSE_ICON = `url("data:image/svg+xml,${encodeURIComponent(
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20"><path d="M6.28 5.22a.75.75 0 0 0-1.06 1.06L8.94 10l-3.72 3.72a.75.75 0 1 0 1.06 1.06L10 11.06l3.72 3.72a.75.75 0 1 0 1.06-1.06L11.06 10l3.72-3.72a.75.75 0 0 0-1.06-1.06L10 8.94 6.28 5.22Z"/></svg>`,
)}")`;

export const css = (): string => `
  <style>
    :host {
      display: contents;
    }

    .hds-dialog {
      box-sizing: border-box;
      flex-direction: column;
      gap: var(--hds-space-md);
      inline-size: min(32rem, 100% - 2 * var(--hds-space-md));
      max-inline-size: none;
      max-block-size: calc(100% - 2 * var(--hds-space-md));
      margin: auto;
      border: 1px var(--hds-border-style-solid) var(--hds-color-border);
      border-radius: var(--hds-radius-3xl);
      padding: var(--hds-space-lg);
      background: var(--hds-color-surface);
      color: var(--hds-color-text);
      box-shadow: var(--hds-shadow-lg);
      font-family: var(--hds-font-family);
      font-size: var(--hds-font-size-base);
      line-height: var(--hds-line-height-normal);
      overscroll-behavior: contain;
      opacity: 0;

      &[open] {
        display: flex;
        opacity: 1;
      }

      &::backdrop {
        overflow: hidden;
        overscroll-behavior: contain;
        background: color-mix(in oklab, black 50%, transparent);
        opacity: 0;
      }

      &[open]::backdrop {
        opacity: 1;
      }
    }

    @media (max-width: 30rem) {
      .hds-dialog {
        inline-size: calc(100% - var(--hds-space-md));
        max-block-size: calc(100% - var(--hds-space-md));
        padding: var(--hds-space-md);
      }
    }

    .hds-dialog__header {
      display: flex;
      align-items: flex-start;
      gap: var(--hds-space-sm);
      flex: none;
    }

    .hds-dialog__heading {
      flex: 1;
      margin: 0;
      padding-block-start: var(--hds-space-2xs);
      font-size: var(--hds-font-size-lg);
      font-weight: var(--hds-font-weight-semibold);
      line-height: var(--hds-line-height-snug);
    }

    .hds-dialog__heading:empty {
      display: none;
    }

    .hds-dialog__close {
      display: grid;
      place-items: center;
      flex: none;
      box-sizing: border-box;
      inline-size: 2.75rem;
      block-size: 2.75rem;
      margin-inline-start: auto;
      margin-block-start: calc(var(--hds-space-xs) * -1);
      margin-inline-end: calc(var(--hds-space-xs) * -1);
      border: 1px var(--hds-border-style-solid) transparent;
      border-radius: var(--hds-radius-full);
      padding: 0;
      background: transparent;
      color: var(--hds-color-text-weak);
      cursor: pointer;

      &::before {
        inline-size: 1.25rem;
        block-size: 1.25rem;
        background: currentColor;
        content: "";
        mask: ${CLOSE_ICON} center / 1.25rem no-repeat;
      }

      &:focus-visible {
        outline: 2px solid var(--hds-color-focus);
        outline-offset: 2px;
      }
    }

    @media (hover: hover) {
      .hds-dialog__close:hover {
        background: var(--hds-color-neutral-soft);
        color: var(--hds-color-text);
      }
    }

    .hds-dialog__body {
      display: flex;
      flex-direction: column;
      gap: var(--hds-space-sm);
      flex: 1 1 auto;
      min-block-size: 0;
      overflow-y: auto;
      overscroll-behavior: contain;
      color: var(--hds-color-text-weak);
    }

    .hds-dialog__body ::slotted(*) {
      margin: 0;
    }

    ::slotted([slot="actions"]) {
      flex: none;
      display: flex;
      flex-wrap: wrap;
      justify-content: flex-end;
      gap: var(--hds-space-xs);
      margin-block-start: var(--hds-space-xs);
    }

    @media (prefers-reduced-motion: no-preference) {
      .hds-dialog {
        scale: 0.97;
        translate: 0 0.625rem;
        transition-property: opacity, scale, translate, display, overlay;
        transition-duration: var(--hds-duration-slow);
        transition-timing-function: var(--hds-ease-out);
        transition-behavior: allow-discrete;

        &[open] {
          scale: 1;
          translate: 0 0;

          @starting-style {
            opacity: 0;
            scale: 0.97;
            translate: 0 0.625rem;
          }
        }

        &::backdrop {
          transition-property: opacity, display, overlay;
          transition-duration: var(--hds-duration-slow);
          transition-timing-function: var(--hds-ease-out);
          transition-behavior: allow-discrete;
        }

        &[open]::backdrop {
          @starting-style {
            opacity: 0;
          }
        }
      }

      .hds-dialog__close {
        transition-property: background-color, color, scale;
        transition-duration: var(--hds-duration-normal);
        transition-timing-function: var(--hds-ease-out);

        &:active {
          scale: 0.92;
        }
      }
    }

    @media (forced-colors: active) {
      .hds-dialog {
        border-color: CanvasText;
      }

      .hds-dialog__close {
        border-color: ButtonText;
      }

      .hds-dialog__close::before {
        forced-color-adjust: none;
        background: ButtonText;
      }
    }
  </style>
`;

export const html = (): string => `
  <dialog class="hds-dialog" id="dialog">
    <div class="hds-dialog__header">
      <h2 class="hds-dialog__heading" id="heading"></h2>
      <button
        class="hds-dialog__close"
        type="button"
        data-close
        commandfor="dialog"
        command="request-close"
        aria-label="Close"
      ></button>
    </div>
    <div class="hds-dialog__body"><slot></slot></div>
    <slot name="actions"></slot>
  </dialog>
`;

const Template = {
  render(): string {
    return `
      ${css()}
      ${html()}
    `;
  },

  update(root: ShadowRoot, state: DialogState): void {
    const dialog = find<HTMLDialogElement>(root, ".hds-dialog");
    const heading = find<HTMLElement>(root, ".hds-dialog__heading");
    const close = find<HTMLButtonElement>(root, "[data-close]");

    heading.textContent = state.heading;
    setStringAttribute(
      dialog,
      "aria-labelledby",
      state.heading ? "heading" : "",
    );
    setStringAttribute(
      dialog,
      "aria-label",
      state.heading ? "" : state.ariaLabel,
    );
    setStringAttribute(dialog, "closedby", state.closedBy);
    setStringAttribute(close, "aria-label", state.closeLabel);
  },
};

export default Template;
