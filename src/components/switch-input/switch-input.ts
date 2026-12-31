import { find } from "../shared/field.js";
import { HdsFormControl } from "../shared/form-control.js";
import Template from "./switch-input.template.js";
import type { SwitchInputState } from "./switch-input.types.js";

let switchInputInstance = 0;

export class HdsSwitchInput extends HdsFormControl<HTMLInputElement> {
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

  protected readonly control: HTMLInputElement;

  constructor() {
    super();
    const instanceId = ++switchInputInstance;

    this.root.innerHTML = Template.render({
      controlId: `hds-switch-input-${instanceId}-control`,
      hintId: `hds-switch-input-${instanceId}-hint`,
      errorId: `hds-switch-input-${instanceId}-error`,
    });
    this.control = find<HTMLInputElement>(this.root, "input");
  }

  override connectedCallback(): void {
    this.control.defaultChecked = this.hasAttribute("checked");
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

  override get value(): string {
    const value = this.getAttribute("value");
    return value === null ? "on" : value;
  }

  override set value(value: string) {
    this.setAttribute("value", String(value));
  }

  protected override resetControl(): void {
    this.control.checked = this.hasAttribute("checked");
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

  private get state(): SwitchInputState {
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

if (!customElements.get("hds-switch-input")) {
  customElements.define("hds-switch-input", HdsSwitchInput);
}

declare global {
  interface HTMLElementTagNameMap {
    "hds-switch-input": HdsSwitchInput;
  }
}
