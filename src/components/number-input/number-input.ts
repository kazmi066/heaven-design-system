import { find, setStringAttribute } from "../shared/field.js";
import { HdsFormControl, submitOnEnter } from "../shared/form-control.js";
import Template from "./number-input.template.js";
import type { NumberInputState } from "./number-input.types.js";

export class HdsNumberInput extends HdsFormControl<HTMLInputElement> {
  static observedAttributes = [
    "label",
    "hint",
    "name",
    "min",
    "max",
    "step",
    "value",
    "autocomplete",
    "aria-label",
    "error-message",
    "decrease-label",
    "increase-label",
    "disabled",
    "readonly",
    "required",
  ];

  protected readonly control: HTMLInputElement;
  private readonly decrease: HTMLButtonElement;
  private readonly increase: HTMLButtonElement;
  private readonly status: HTMLElement;

  constructor() {
    super();
    this.root.innerHTML = Template.render();
    this.control = find<HTMLInputElement>(this.root, "#control");
    this.decrease = find<HTMLButtonElement>(this.root, "[data-decrease]");
    this.increase = find<HTMLButtonElement>(this.root, "[data-increase]");
    this.status = find<HTMLElement>(this.root, "[data-status]");
  }

  override connectedCallback(): void {
    super.connectedCallback();
    this.control.addEventListener("keydown", this.handleKeydown);
    this.decrease.addEventListener("click", this.handleDecrease);
    this.increase.addEventListener("click", this.handleIncrease);
  }

  override disconnectedCallback(): void {
    super.disconnectedCallback();
    this.control.removeEventListener("keydown", this.handleKeydown);
    this.decrease.removeEventListener("click", this.handleDecrease);
    this.increase.removeEventListener("click", this.handleIncrease);
  }

  get valueAsNumber(): number {
    return this.control.valueAsNumber;
  }

  set valueAsNumber(value: number) {
    this.value = Number.isNaN(value) ? "" : String(value);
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

  private get state(): NumberInputState {
    return {
      label: this.label,
      hint: this.hint,
      name: this.name,
      min: this.min,
      max: this.max,
      step: this.step,
      autocomplete: this.getAttribute("autocomplete") || "",
      ariaLabel: this.getAttribute("aria-label") || "",
      errorMessage: this.errorMessage,
      decreaseLabel: this.getAttribute("decrease-label") || "Decrease",
      increaseLabel: this.getAttribute("increase-label") || "Increase",
      disabled: this.isDisabled,
      readonly: this.readOnly,
      required: this.required,
    };
  }

  protected render(): void {
    Template.update(this.root, this.state);
  }

  private stepBy(direction: 1 | -1): void {
    const { control } = this;
    const before = control.value;

    if (direction > 0) {
      control.stepUp();
    } else {
      control.stepDown();
    }

    if (control.value === before) {
      return;
    }

    control.dispatchEvent(
      new Event("input", { bubbles: true, composed: true }),
    );
    control.dispatchEvent(new Event("change", { bubbles: true }));
    this.status.textContent = control.value;
  }

  private readonly handleDecrease = (): void => {
    this.stepBy(-1);
  };

  private readonly handleIncrease = (): void => {
    this.stepBy(1);
  };

  private readonly handleKeydown = (event: KeyboardEvent): void => {
    submitOnEnter(event, this.form);
  };
}

if (!customElements.get("hds-number-input")) {
  customElements.define("hds-number-input", HdsNumberInput);
}

declare global {
  interface HTMLElementTagNameMap {
    "hds-number-input": HdsNumberInput;
  }
}
