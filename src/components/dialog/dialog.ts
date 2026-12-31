import { find, setStringAttribute } from "../shared/field.js";
import Template from "./dialog.template.js";
import type { DialogClosedBy, DialogState } from "./dialog.types.js";

const hasInvokerCommands = Object.hasOwn(
  HTMLButtonElement.prototype,
  "commandForElement",
);

const hasClosedBy = "closedBy" in HTMLDialogElement.prototype;

const VALID_CLOSED_BY = new Set<DialogClosedBy>([
  "any",
  "closerequest",
  "none",
  "",
]);

export class HdsDialog extends HTMLElement {
  static observedAttributes = [
    "heading",
    "close-label",
    "aria-label",
    "closedby",
  ];

  protected readonly root: ShadowRoot;
  protected readonly dialog: HTMLDialogElement;
  private readonly closeButton: HTMLButtonElement;

  constructor() {
    super();
    this.root = this.attachShadow({ mode: "open" });
    this.root.innerHTML = Template.render();
    this.dialog = find<HTMLDialogElement>(this.root, "dialog");
    this.closeButton = find<HTMLButtonElement>(this.root, "[data-close]");
    Template.update(this.root, this.state);
  }

  connectedCallback(): void {
    this.addEventListener("command", this.handleCommand);
    this.dialog.addEventListener("close", this.handleClose);
    this.dialog.addEventListener("cancel", this.handleCancel);
    this.dialog.addEventListener("click", this.handleBackdropClick);
    if (!hasInvokerCommands) {
      this.closeButton.addEventListener("click", this.handleFallbackClose);
    }
    Template.update(this.root, this.state);
  }

  disconnectedCallback(): void {
    this.removeEventListener("command", this.handleCommand);
    this.dialog.removeEventListener("close", this.handleClose);
    this.dialog.removeEventListener("cancel", this.handleCancel);
    this.dialog.removeEventListener("click", this.handleBackdropClick);
    this.closeButton.removeEventListener("click", this.handleFallbackClose);
  }

  attributeChangedCallback(
    _name: string,
    oldValue: string | null,
    newValue: string | null,
  ): void {
    if (oldValue !== newValue) {
      Template.update(this.root, this.state);
    }
  }

  get open(): boolean {
    return this.dialog.open;
  }

  get returnValue(): string {
    return this.dialog.returnValue;
  }

  set returnValue(value: string) {
    this.dialog.returnValue = value;
  }

  get heading(): string {
    return this.getAttribute("heading") || "";
  }

  set heading(value: string) {
    setStringAttribute(this, "heading", value);
  }

  get closeLabel(): string {
    return this.getAttribute("close-label") || "Close";
  }

  set closeLabel(value: string) {
    setStringAttribute(this, "close-label", value);
  }

  get closedBy(): DialogClosedBy {
    const raw = (this.getAttribute("closedby") || "") as DialogClosedBy;
    return VALID_CLOSED_BY.has(raw) ? raw : "";
  }

  set closedBy(value: DialogClosedBy) {
    setStringAttribute(this, "closedby", value);
  }

  showModal(): void {
    this.dialog.returnValue = "";
    this.dialog.showModal();
    this.querySelector<HTMLElement>(
      "[autofocus]:not([disabled], [hidden])",
    )?.focus();
  }

  close(returnValue?: string): void {
    this.dialog.close(returnValue);
  }

  requestClose(returnValue?: string): void {
    if (typeof this.dialog.requestClose === "function") {
      this.dialog.requestClose(returnValue);
      return;
    }

    const cancelEvent = new Event("cancel", { cancelable: true });
    if (this.dispatchEvent(cancelEvent)) {
      this.dialog.close(returnValue);
    }
  }

  private get state(): DialogState {
    return {
      heading: this.heading,
      closeLabel: this.closeLabel,
      ariaLabel: this.getAttribute("aria-label") || "",
      closedBy: this.closedBy,
    };
  }

  private readonly handleCommand = (event: Event): void => {
    const { command, source } = event as CommandEvent;

    if (command === "--show-modal") {
      // Safari does not focus a clicked button, so closing would lose the place.
      if (source instanceof HTMLElement) {
        source.focus({ preventScroll: true });
      }

      this.showModal();
    } else if (command === "--close") {
      this.close(source?.getAttribute("value") || "");
    } else if (command === "--request-close") {
      this.requestClose(source?.getAttribute("value") || "");
    }
  };

  private readonly handleFallbackClose = (): void => {
    this.requestClose();
  };

  private readonly handleBackdropClick = (event: MouseEvent): void => {
    if (
      hasClosedBy ||
      this.closedBy !== "any" ||
      event.target !== this.dialog
    ) {
      return;
    }

    const rect = this.dialog.getBoundingClientRect();
    const inside =
      event.clientX >= rect.left &&
      event.clientX <= rect.right &&
      event.clientY >= rect.top &&
      event.clientY <= rect.bottom;

    if (!inside) {
      this.requestClose();
    }
  };

  private readonly handleCancel = (event: Event): void => {
    if (this.closedBy === "none") {
      event.preventDefault();
      return;
    }

    if (!this.dispatchEvent(new Event("cancel", { cancelable: true }))) {
      event.preventDefault();
    }
  };

  private readonly handleClose = (): void => {
    this.dispatchEvent(new Event("close"));
  };
}

if (!customElements.get("hds-dialog")) {
  customElements.define("hds-dialog", HdsDialog);
}

declare global {
  interface HTMLElementTagNameMap {
    "hds-dialog": HdsDialog;
  }
}
