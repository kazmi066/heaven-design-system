type Control = HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement;

export const setStringAttribute = (
  element: Element,
  name: string,
  value: string,
): void => {
  if (value) {
    element.setAttribute(name, value);
  } else {
    element.removeAttribute(name);
  }
};

export const find = <T extends Element>(
  root: ParentNode,
  selector: string,
): T => {
  const element = root.querySelector<T>(selector);

  if (!element) {
    throw new Error(`Template is missing ${selector}.`);
  }

  return element;
};

export const syncHint = (hint: HTMLElement, text: string): string => {
  hint.textContent = text;
  return text ? hint.id : "";
};

/**
 * Shows the browser's message once the control is marked with `data-reported`.
 * `:user-invalid` cannot do this in a shadow root, where a form reset never
 * clears it. Set `quiet` when another element shows the browser's message.
 * A `problem` makes the control invalid but waits for `data-reported` to show.
 */
export const syncFieldValidity = (
  control: Control,
  error: HTMLElement,
  customMessage: string,
  hintId = "",
  quiet = false,
  problem = "",
): void => {
  control.setCustomValidity(customMessage || problem);
  const reported = control.matches("[data-reported]:invalid");
  const message =
    customMessage || (reported && !quiet ? control.validationMessage : "");

  error.textContent = message;
  control.setAttribute("aria-invalid", message || reported ? "true" : "false");

  const describedBy = [hintId, message ? error.id : ""]
    .filter(Boolean)
    .join(" ");
  setStringAttribute(control, "aria-describedby", describedBy);
};

export const hintStyles = (block: string): string => `
    .${block}__hint {
      margin: 0;
      color: var(--hds-color-text-weak);
      font-size: var(--hds-font-size-sm);
      font-weight: var(--hds-font-weight-regular);
      line-height: var(--hds-line-height-normal);
    }

    .${block}__hint:empty {
      display: none;
    }
`;

export const errorStyles = (block: string): string => `
    .${block}__error {
      display: flex;
      align-items: flex-start;
      gap: var(--hds-space-2xs);
      margin: 0;
      color: var(--hds-color-text-danger);
      font-size: var(--hds-font-size-sm);
      font-weight: var(--hds-font-weight-semibold);
      line-height: var(--hds-line-height-normal);

      &::before {
        content: "" / "";
        flex: none;
        inline-size: 1em;
        block-size: 1lh;
        background: currentColor;
        mask: url('data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 20 20%22%3E%3Cpath fill-rule=%22evenodd%22 d=%22M10 18a8 8 0 1 0 0-16 8 8 0 0 0 0 16ZM9 6a1 1 0 1 1 2 0v4a1 1 0 1 1-2 0V6Zm1 9a1.25 1.25 0 1 0 0-2.5A1.25 1.25 0 0 0 10 15Z%22/%3E%3C/svg%3E') center / 1em no-repeat;
      }
    }

    .${block}__error:empty {
      display: none;
    }

    @media (prefers-reduced-motion: no-preference) {
      .${block}__error {
        transition-property: opacity, translate;
        transition-duration: var(--hds-duration-slow);
        transition-timing-function: var(--hds-ease-out);

        @starting-style {
          opacity: 0;
          translate: 0 calc(var(--hds-space-2xs) * -1);
        }
      }
    }

    @media (forced-colors: active) {
      .${block}__error::before {
        forced-color-adjust: none;
        background: CanvasText;
      }
    }
`;
