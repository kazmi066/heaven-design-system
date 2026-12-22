import { find, setStringAttribute } from "../shared/field.js";
import Template from "./alert.template.js";
import type { AlertState } from "./alert.types.js";

export class HdsAlert extends HTMLElement {
  static observedAttributes = ["dismissible", "close-label"];

  private readonly root: ShadowRoot;
  private readonly closeButton: HTMLButtonElement;

  constructor() {
    super();
    this.root = this.attachShadow({ mode: "open" });
    this.root.innerHTML = Template.render();
    this.closeButton = find<HTMLButtonElement>(this.root, "[data-close]");
  }

  connectedCallback(): void {
    this.closeButton.addEventListener("click", this.handleDismiss);
    this.sync();
  }

  disconnectedCallback(): void {
    this.closeButton.removeEventListener("click", this.handleDismiss);
  }

  attributeChangedCallback(
    _name: string,
    oldValue: string | null,
    newValue: string | null,
  ): void {
    if (oldValue !== newValue) {
      this.sync();
    }
  }

  get dismissible(): boolean {
    return this.hasAttribute("dismissible");
  }

  set dismissible(value: boolean) {
    this.toggleAttribute("dismissible", Boolean(value));
  }

  get closeLabel(): string {
    return this.getAttribute("close-label") || "Dismiss";
  }

  set closeLabel(value: string) {
    setStringAttribute(this, "close-label", value);
  }

  private get state(): AlertState {
    return {
      dismissible: this.dismissible,
      closeLabel: this.closeLabel,
    };
  }

  private sync(): void {
    Template.update(this.root, this.state);
  }

  private readonly handleDismiss = (): void => {
    const event = new CustomEvent("hds-alert-dismiss", {
      bubbles: true,
      cancelable: true,
    });

    if (this.dispatchEvent(event)) {
      this.hidden = true;
    }
  };
}

if (!customElements.get("hds-alert")) {
  customElements.define("hds-alert", HdsAlert);
}

declare global {
  interface HTMLElementTagNameMap {
    "hds-alert": HdsAlert;
  }

  interface HTMLElementEventMap {
    "hds-alert-dismiss": CustomEvent<void>;
  }
}
