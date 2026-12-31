import { setStringAttribute } from "../shared/field.js";
import { adoptStyles } from "../shared/styles.js";
import Template, { cssText } from "./radio-input.template.js";
import type { RadioInputState } from "./radio-input.types.js";

let radioInputInstance = 0;

export class HdsRadioInput extends HTMLElement {
  static observedAttributes = [
    "label",
    "hint",
    "name",
    "value",
    "aria-label",
    "error-message",
    "checked",
    "disabled",
    "required",
  ];

  private control?: HTMLInputElement;
  private pendingChecked?: boolean;
  private rootNode?: Node;

  connectedCallback(): void {
    adoptStyles(this, "hds-radio-input-styles", cssText());

    if (!this.control) {
      const instanceId = ++radioInputInstance;

      this.innerHTML = Template.render({
        controlId: `hds-radio-input-${instanceId}-control`,
        hintId: `hds-radio-input-${instanceId}-hint`,
        errorId: `hds-radio-input-${instanceId}-error`,
      });

      const input = this.querySelector<HTMLInputElement>("input");

      if (!input) {
        throw new Error("Radio input control is unavailable.");
      }

      this.control = input;
      this.control.defaultChecked = this.hasAttribute("checked");
      if (this.pendingChecked !== undefined) {
        this.control.checked = this.pendingChecked;
      }
    }

    this.control.addEventListener("change", this.handleChange);
    this.control.addEventListener("invalid", this.handleInvalid);
    this.rootNode = this.getRootNode();
    this.rootNode.addEventListener("reset", this.handleReset);
    this.sync();
  }

  disconnectedCallback(): void {
    this.control?.removeEventListener("change", this.handleChange);
    this.control?.removeEventListener("invalid", this.handleInvalid);
    this.rootNode?.removeEventListener("reset", this.handleReset);
  }

  attributeChangedCallback(
    name: string,
    oldValue: string | null,
    newValue: string | null,
  ): void {
    if (oldValue === newValue) {
      return;
    }

    if (name === "checked") {
      if (this.control) {
        this.control.defaultChecked = newValue !== null;
      } else {
        this.pendingChecked = newValue !== null;
      }
    }

    if (this.control) {
      this.sync();
    }
  }

  get checked(): boolean {
    if (this.control) {
      return this.control.checked;
    }

    return this.pendingChecked === undefined
      ? this.hasAttribute("checked")
      : this.pendingChecked;
  }

  set checked(value: boolean) {
    this.pendingChecked = Boolean(value);

    if (this.control) {
      this.control.checked = this.pendingChecked;
    }
  }

  get disabled(): boolean {
    return this.control
      ? this.control.matches(":disabled")
      : this.hasAttribute("disabled");
  }

  set disabled(value: boolean) {
    this.toggleAttribute("disabled", Boolean(value));
  }

  get required(): boolean {
    return this.hasAttribute("required");
  }

  set required(value: boolean) {
    this.toggleAttribute("required", Boolean(value));
  }

  get label(): string {
    return this.getAttribute("label") || "";
  }

  set label(value: string) {
    setStringAttribute(this, "label", value);
  }

  get hint(): string {
    return this.getAttribute("hint") || "";
  }

  set hint(value: string) {
    setStringAttribute(this, "hint", value);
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
    this.control?.focus(options);
  }

  private get input(): HTMLInputElement {
    if (!this.control) {
      throw new Error("Radio input is not connected.");
    }

    return this.control;
  }

  private get state(): RadioInputState {
    return {
      label: this.label,
      hint: this.hint,
      name: this.name,
      value: this.value,
      ariaLabel: this.getAttribute("aria-label") || "",
      errorMessage: this.errorMessage,
      disabled: this.hasAttribute("disabled"),
      required: this.required,
      quiet: this.closest("hds-fieldset") !== null || this.group[0] !== this,
    };
  }

  /** The radios that share this one's name and form, in page order. */
  private get group(): HdsRadioInput[] {
    const { form, name } = this.input;
    const root = this.getRootNode() as Document | ShadowRoot | Element;

    return name
      ? [...root.querySelectorAll<HdsRadioInput>("hds-radio-input")].filter(
          ({ control }) => control?.name === name && control.form === form,
        )
      : [this];
  }

  private sync(): void {
    Template.update(this, this.state);
  }

  // Choosing one radio makes the whole group valid.
  private readonly handleChange = (): void => {
    for (const radio of this.group) {
      radio.sync();
    }
  };

  private readonly handleInvalid = (): void => {
    this.input.dataset.reported = "";
    this.sync();
  };

  private readonly handleReset = (event: Event): void => {
    if (event.target === this.input.form) {
      delete this.input.dataset.reported;
      this.sync();
    }
  };
}

if (!customElements.get("hds-radio-input")) {
  customElements.define("hds-radio-input", HdsRadioInput);
}

declare global {
  interface HTMLElementTagNameMap {
    "hds-radio-input": HdsRadioInput;
  }
}
