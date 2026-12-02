import { setStringAttribute } from "../shared/field.js";
import Template, { css } from "./switch-input.template.js";
import type { SwitchInputState } from "./switch-input.types.js";

let switchInputInstance = 0;

export class HdsSwitchInput extends HTMLElement {
  static observedAttributes = [
    "label",
    "name",
    "value",
    "aria-label",
    "error-message",
    "checked",
    "disabled",
    "required",
  ];

  private _input?: HTMLInputElement;
  private _checked?: boolean;

  connectedCallback(): void {
    if (!document.getElementById("hds-switch-input-styles")) {
      document.head.insertAdjacentHTML("beforeend", css());
    }

    if (!this._input) {
      const instanceId = ++switchInputInstance;

      this.innerHTML = Template.render({
        ...this.state,
        controlId: `hds-switch-input-${instanceId}-control`,
        labelId: `hds-switch-input-${instanceId}-label`,
        errorId: `hds-switch-input-${instanceId}-error`,
      });

      const input = this.querySelector<HTMLInputElement>("input");

      if (!input) {
        throw new Error("Switch input control is unavailable.");
      }

      this._input = input;
    }

    this.sync();
  }

  attributeChangedCallback(
    name: string,
    _oldValue: string | null,
    newValue: string | null,
  ): void {
    if (name === "checked") {
      this._checked = newValue !== null;

      if (this._input) {
        this._input.defaultChecked = this._checked;
      }
    }

    if (this._input) {
      this.sync();
    }
  }

  get checked(): boolean {
    if (this._input) {
      return this._input.checked;
    }

    return this._checked === undefined
      ? this.hasAttribute("checked")
      : this._checked;
  }

  set checked(value: boolean) {
    this._checked = Boolean(value);

    if (this._input) {
      this._input.checked = this._checked;
    }
  }

  get disabled(): boolean {
    return this.hasAttribute("disabled");
  }

  set disabled(value: boolean) {
    this.toggleAttribute("disabled", value);
  }

  get required(): boolean {
    return this.hasAttribute("required");
  }

  set required(value: boolean) {
    this.toggleAttribute("required", value);
  }

  get name(): string {
    return this.getAttribute("name") || "";
  }

  set name(value: string) {
    setStringAttribute(this, "name", value);
  }

  get value(): string {
    const value = this.getAttribute("value");

    return value === null ? "on" : value;
  }

  set value(value: string) {
    this.setAttribute("value", String(value));
  }

  get errorMessage(): string {
    return this.getAttribute("error-message") || "";
  }

  set errorMessage(value: string) {
    setStringAttribute(this, "error-message", value);
  }

  get validity(): ValidityState {
    return this.input.validity;
  }

  get validationMessage(): string {
    return this.input.validationMessage;
  }

  get willValidate(): boolean {
    return this.input.willValidate;
  }

  checkValidity(): boolean {
    return this.input.checkValidity();
  }

  reportValidity(): boolean {
    return this.input.reportValidity();
  }

  setCustomValidity(message: string): void {
    this.errorMessage = String(message);
  }

  override focus(options?: FocusOptions): void {
    this._input?.focus(options);
  }

  private get input(): HTMLInputElement {
    if (!this._input) {
      throw new Error("Switch input is not connected.");
    }

    return this._input;
  }

  private get state(): SwitchInputState {
    return {
      label: this.getAttribute("label") || "",
      name: this.name,
      value: this.value,
      ariaLabel: this.getAttribute("aria-label") || "",
      errorMessage: this.errorMessage,
      checked: this.checked,
      disabled: this.disabled,
      required: this.required,
    };
  }

  private sync(): void {
    Template.update(this, this.state);
  }
}

if (!customElements.get("hds-switch-input")) {
  customElements.define("hds-switch-input", HdsSwitchInput);
}

declare global {
  interface HTMLElementTagNameMap {
    "hds-switch-input": HdsSwitchInput;
  }
}
