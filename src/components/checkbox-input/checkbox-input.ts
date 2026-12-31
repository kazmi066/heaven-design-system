import { find } from "../shared/field.js";
import { HdsFormControl } from "../shared/form-control.js";
import Template from "./checkbox-input.template.js";
import type { CheckboxInputState } from "./checkbox-input.types.js";

let checkboxInputInstance = 0;

export class HdsCheckboxInput extends HdsFormControl<HTMLInputElement> {
  static observedAttributes = [
    "label",
    "hint",
    "name",
    "value",
    "aria-label",
    "error-message",
    "checked",
    "indeterminate",
    "disabled",
    "required",
  ];

  protected readonly control: HTMLInputElement;

  constructor() {
    super();
    const instanceId = ++checkboxInputInstance;

    this.root.innerHTML = Template.render({
      controlId: `hds-checkbox-input-${instanceId}-control`,
      hintId: `hds-checkbox-input-${instanceId}-hint`,
      errorId: `hds-checkbox-input-${instanceId}-error`,
    });
    this.control = find<HTMLInputElement>(this.root, "input");
  }

  override connectedCallback(): void {
    this.control.defaultChecked = this.hasAttribute("checked");
    if (this.hasAttribute("indeterminate")) {
      this.control.indeterminate = true;
    }
    super.connectedCallback();
  }

  override attributeChangedCallback(
    name: string,
    oldValue: string | null,
    newValue: string | null,
  ): void {
    if (oldValue === newValue) {
      return;
    }

    if (name === "checked") {
      this.control.defaultChecked = newValue !== null;
    } else if (name === "indeterminate") {
      this.control.indeterminate = newValue !== null;
    }

    this.sync();
  }

  get checked(): boolean {
    return this.control.checked;
  }

  set checked(value: boolean) {
    this.control.checked = Boolean(value);
    this.sync();
  }

  get indeterminate(): boolean {
    return this.control.indeterminate;
  }

  set indeterminate(value: boolean) {
    this.control.indeterminate = Boolean(value);
    this.sync();
  }

  override get value(): string {
    const value = this.getAttribute("value");
    return value === null ? "on" : value;
  }

  override set value(value: string) {
    this.setAttribute("value", String(value));
  }

  protected override resetControl(): void {
    this.control.checked = this.hasAttribute("checked");
    this.control.indeterminate = this.hasAttribute("indeterminate");
    this.sync();
  }

  override formStateRestoreCallback(
    state: string | File | FormData | null,
  ): void {
    this.checked = state !== null;
  }

  protected override getFormValue(): string | null {
    return this.control.checked ? this.value : null;
  }

  private get state(): CheckboxInputState {
    return {
      label: this.label,
      hint: this.hint,
      name: this.name,
      value: this.value,
      ariaLabel: this.getAttribute("aria-label") || "",
      errorMessage: this.errorMessage,
      disabled: this.isDisabled,
      required: this.required,
    };
  }

  protected render(): void {
    Template.update(this.root, this.state);
  }
}

if (!customElements.get("hds-checkbox-input")) {
  customElements.define("hds-checkbox-input", HdsCheckboxInput);
}

declare global {
  interface HTMLElementTagNameMap {
    "hds-checkbox-input": HdsCheckboxInput;
  }
}
