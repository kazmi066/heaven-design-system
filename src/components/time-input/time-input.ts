import { find, setStringAttribute } from "../shared/field.js";
import { HdsFormControl, submitOnEnter } from "../shared/form-control.js";
import Template from "./time-input.template.js";
import type { TimeInputState } from "./time-input.types.js";

export class HdsTimeInput extends HdsFormControl<HTMLInputElement> {
  static observedAttributes = [
    "label",
    "hint",
    "name",
    "min",
    "max",
    "step",
    "value",
    "aria-label",
    "error-message",
    "disabled",
    "readonly",
    "required",
  ];

  protected readonly control: HTMLInputElement;

  constructor() {
    super();
    this.root.innerHTML = Template.render();
    this.control = find<HTMLInputElement>(this.root, "#control");
  }

  override connectedCallback(): void {
    super.connectedCallback();
    this.control.addEventListener("keydown", this.handleKeydown);
  }

  override disconnectedCallback(): void {
    super.disconnectedCallback();
    this.control.removeEventListener("keydown", this.handleKeydown);
  }

  get min(): string {
    return this.getAttribute("min") || "";
  }

  set min(value: string) {
    setStringAttribute(this, "min", value);
  }

  get max(): string {
    return this.getAttribute("max") || "";
  }

  set max(value: string) {
    setStringAttribute(this, "max", value);
  }

  get step(): string {
    return this.getAttribute("step") || "";
  }

  set step(value: string) {
    setStringAttribute(this, "step", value);
  }

  get readOnly(): boolean {
    return this.hasAttribute("readonly");
  }

  set readOnly(value: boolean) {
    this.toggleAttribute("readonly", Boolean(value));
  }

  private get state(): TimeInputState {
    return {
      label: this.label,
      hint: this.hint,
      name: this.name,
      min: this.min,
      max: this.max,
      step: this.step,
      ariaLabel: this.getAttribute("aria-label") || "",
      errorMessage: this.errorMessage,
      disabled: this.isDisabled,
      readonly: this.readOnly,
      required: this.required,
    };
  }

  protected render(): void {
    Template.update(this.root, this.state);
  }

  private readonly handleKeydown = (event: KeyboardEvent): void => {
    submitOnEnter(event, this.form);
  };
}

if (!customElements.get("hds-time-input")) {
  customElements.define("hds-time-input", HdsTimeInput);
}

declare global {
  interface HTMLElementTagNameMap {
    "hds-time-input": HdsTimeInput;
  }
}
