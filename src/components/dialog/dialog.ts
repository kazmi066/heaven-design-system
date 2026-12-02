import { find } from "../shared/field.js";
import Template from "./dialog.template.js";
import type { DialogState } from "./dialog.types.js";

export class HdsDialog extends HTMLElement {
  static observedAttributes = ["heading", "close-label"];

  private readonly root: ShadowRoot;
  private readonly dialog: HTMLDialogElement;

  constructor() {
    super();
    this.root = this.attachShadow({ mode: "open" });
    this.root.innerHTML = Template.render(this.state);
    this.dialog = find<HTMLDialogElement>(this.root, "dialog");
    this.addEventListener("command", this.handleCommand);
    this.dialog.addEventListener("close", this.handleClose);
  }

  attributeChangedCallback(): void {
    Template.update(this.root, this.state);
  }

  get open(): boolean {
    return this.dialog.open;
  }

  get returnValue(): string {
    return this.dialog.returnValue;
  }

  showModal(): void {
    this.dialog.returnValue = "";
    this.dialog.showModal();
    this.querySelector<HTMLElement>("[autofocus]")?.focus();
  }

  close(returnValue?: string): void {
    this.dialog.close(returnValue);
  }

  private get state(): DialogState {
    return {
      heading: this.getAttribute("heading") || "",
      closeLabel: this.getAttribute("close-label") || "Close",
    };
  }

  private readonly handleCommand = (event: CommandEvent): void => {
    if (event.command === "--show-modal") {
      this.showModal();
    } else if (event.command === "--close") {
      this.close(event.source?.getAttribute("value") || "");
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

  interface HTMLElementEventMap {
    command: CommandEvent;
  }
}
