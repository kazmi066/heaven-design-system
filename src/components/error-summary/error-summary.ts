import { setStringAttribute } from "../shared/field.js";
import { adoptStyles } from "../shared/styles.js";
import { ERROR_SUMMARY_HEADING } from "./error-summary.constants.js";
import { cssText, listItems } from "./error-summary.template.js";
import type { ErrorSummaryItem } from "./error-summary.types.js";

/** What native controls and the HDS fields have in common. */
type Field = HTMLInputElement;

const GROUPS = "hds-fieldset, fieldset";

let errorSummaryInstance = 0;
let fieldInstance = 0;

const isRadio = (field: Field): boolean => field.type === "radio";

const fieldLabel = (field: Field): string => {
  // A radio's own label is one of the answers. The question is on the group.
  const group = isRadio(field) ? field.closest(GROUPS) : null;
  const text = group
    ? group.getAttribute("label") || group.querySelector("legend")?.textContent
    : field.getAttribute("label") ||
      field.labels?.[0]?.textContent ||
      field.getAttribute("aria-label");

  return (text || "").trim();
};

const fieldMessage = (field: Field): string => {
  const label = fieldLabel(field);

  // Browser messages never name the field, so they need its label in a list.
  if (field.validity.customError || !label) {
    return field.validationMessage;
  }

  const separator = /[?!.:]$/.test(label) ? " " : ": ";
  return `${label}${separator}${field.validationMessage}`;
};

export class HdsErrorSummary extends HTMLElement {
  private root: Node | undefined;
  private timer = 0;

  connectedCallback(): void {
    adoptStyles(this, "hds-error-summary-styles", cssText());

    this.tabIndex = -1;
    this.setAttribute("role", "group");
    this.syncHeading();

    // The form can come later in the page, so listen above it.
    this.root = this.getRootNode();
    this.root.addEventListener("invalid", this.handleInvalid, true);
    this.root.addEventListener("submit", this.handleClear, true);
    this.root.addEventListener("reset", this.handleClear, true);
    this.addEventListener("click", this.handleClick);

    if (this.autofocus && this.querySelector("li")) {
      this.focus();
    }
  }

  disconnectedCallback(): void {
    this.root?.removeEventListener("invalid", this.handleInvalid, true);
    this.root?.removeEventListener("submit", this.handleClear, true);
    this.root?.removeEventListener("reset", this.handleClear, true);
    this.removeEventListener("click", this.handleClick);
    clearTimeout(this.timer);
  }

  /** The form it belongs to: the one named in `form`, or the one around it. */
  get form(): HTMLFormElement | null {
    const id = this.getAttribute("form");
    const form = id ? this.findById(id) : this.closest("form");

    return form instanceof HTMLFormElement ? form : null;
  }

  private findById(id: string): HTMLElement | null {
    const root = this.getRootNode();

    return root instanceof Document || root instanceof ShadowRoot
      ? root.getElementById(id)
      : null;
  }

  private syncHeading(): void {
    let heading = this.querySelector("h1, h2, h3, h4, h5, h6");

    if (!heading) {
      heading = document.createElement("h2");
      heading.textContent = ERROR_SUMMARY_HEADING;
      this.prepend(heading);
    }

    heading.id ||= `hds-error-summary-${++errorSummaryInstance}`;
    setStringAttribute(this, "aria-labelledby", heading.id);
  }

  private setItems(items: readonly ErrorSummaryItem[]): void {
    let list = this.querySelector("ul");

    if (!list) {
      list = document.createElement("ul");
      this.append(list);
    }

    list.replaceChildren(...listItems(items));
  }

  private get items(): ErrorSummaryItem[] {
    const radioGroups = new Set<string>();
    const fields = [...(this.form?.elements ?? [])] as Field[];

    return fields
      .filter((field) => {
        if (!field.willValidate || field.validity.valid) {
          return false;
        }

        if (isRadio(field)) {
          const seen = radioGroups.has(field.name);
          radioGroups.add(field.name);
          return !seen;
        }

        return true;
      })
      .map((field) => {
        field.id ||= `hds-error-summary-field-${++fieldInstance}`;
        return { id: field.id, message: fieldMessage(field) };
      });
  }

  private readonly handleInvalid = (event: Event): void => {
    const form = this.form;

    if (!form || (event.target as Field).form !== form) {
      return;
    }

    // Stops the browser from moving focus to the first field with a bubble.
    event.preventDefault();

    // Every wrong field sends its own event. Wait for the last one.
    clearTimeout(this.timer);
    this.timer = window.setTimeout(() => {
      const { items } = this;

      this.setItems(items);

      if (items.length) {
        this.focus({ preventScroll: true });
        this.scrollIntoView({ block: "start" });
      }
    });
  };

  private readonly handleClear = (event: Event): void => {
    if (event.target === this.form) {
      this.setItems([]);
    }
  };

  private readonly handleClick = (event: MouseEvent): void => {
    const link = (event.target as Element).closest("a");
    const modified =
      event.ctrlKey || event.metaKey || event.shiftKey || event.altKey;

    if (!link || !link.hash || modified) {
      return;
    }

    const field = this.findById(decodeURIComponent(link.hash.slice(1)));

    if (!field) {
      return;
    }

    // A plain jump would put the field at the very top and hide its label.
    event.preventDefault();
    field.focus({ preventScroll: true });
    (field.closest(GROUPS) ?? field).scrollIntoView({ block: "center" });
  };
}

if (!customElements.get("hds-error-summary")) {
  customElements.define("hds-error-summary", HdsErrorSummary);
}

declare global {
  interface HTMLElementTagNameMap {
    "hds-error-summary": HdsErrorSummary;
  }
}
