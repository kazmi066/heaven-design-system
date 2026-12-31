import Template from "./range-input.template.js";
import { find, setStringAttribute } from "../shared/field.js";
import { HdsFormControl } from "../shared/form-control.js";
import type { RangeInputState } from "./range-input.types.js";

let rangeInputInstance = 0;

export class HdsRangeInput extends HdsFormControl<HTMLInputElement> {
  static observedAttributes = [
    "label",
    "hint",
    "name",
    "value",
    "min",
    "max",
    "step",
    "min-label",
    "max-label",
    "unit",
    "aria-label",
    "aria-valuetext",
    "error-message",
    "disabled",
  ];

  protected readonly control: HTMLInputElement;
  private hasUserInteracted = false;

  constructor() {
    super();
    const instanceId = ++rangeInputInstance;

    this.root.innerHTML = Template.render({
      controlId: `hds-range-input-${instanceId}-control`,
      hintId: `hds-range-input-${instanceId}-hint`,
      errorId: `hds-range-input-${instanceId}-error`,
    });
    this.control = find<HTMLInputElement>(this.root, "input");
  }

  override connectedCallback(): void {
    this.applyBoundsAndValue();
    this.control.addEventListener("input", this.markInteracted);
    super.connectedCallback();
  }

  override disconnectedCallback(): void {
    this.control.removeEventListener("input", this.markInteracted);
    super.disconnectedCallback();
  }

  override attributeChangedCallback(
    name: string,
    oldValue: string | null,
    newValue: string | null,
  ): void {
    if (oldValue === newValue) {
      return;
    }

    if (name === "min" || name === "max" || name === "step") {
      this.control.min = this.min;
      this.control.max = this.max;
      this.control.step = this.step;

      if (!this.hasUserInteracted && this.hasAttribute("value")) {
        this.control.value = this.getAttribute("value") || "";
      }
    }

    super.attributeChangedCallback(name, oldValue, newValue);
  }

  protected override resetControl(): void {
    this.hasUserInteracted = false;
    this.applyBoundsAndValue();
    this.sync();
  }

  get min(): string {
    return this.getAttribute("min") || "0";
  }

  set min(value: string) {
    setStringAttribute(this, "min", String(value));
  }

  get max(): string {
    return this.getAttribute("max") || "100";
  }

  set max(value: string) {
    setStringAttribute(this, "max", String(value));
  }

  get step(): string {
    return this.getAttribute("step") || "1";
  }

  set step(value: string) {
    setStringAttribute(this, "step", String(value));
  }

  get unit(): string {
    return this.getAttribute("unit") || "";
  }

  set unit(value: string) {
    setStringAttribute(this, "unit", value);
  }

  protected override syncValueFromAttribute(value: string): void {
    this.control.min = this.min;
    this.control.max = this.max;
    this.control.step = this.step;
    this.control.value = value;
  }

  private applyBoundsAndValue(): void {
    this.control.min = this.min;
    this.control.max = this.max;
    this.control.step = this.step;

    const attrValue = this.getAttribute("value");
    if (attrValue !== null) {
      this.control.value = attrValue;
    }
  }

  private readonly markInteracted = (): void => {
    this.hasUserInteracted = true;
  };

  private get state(): RangeInputState {
    return {
      label: this.label,
      hint: this.hint,
      name: this.name,
      value: this.getAttribute("value") || "",
      min: this.min,
      max: this.max,
      step: this.step,
      minLabel: this.getAttribute("min-label") || "",
      maxLabel: this.getAttribute("max-label") || "",
      unit: this.unit,
      ariaLabel: this.getAttribute("aria-label") || "",
      ariaValuetext: this.getAttribute("aria-valuetext") || "",
      errorMessage: this.errorMessage,
      disabled: this.isDisabled,
    };
  }

  protected render(): void {
    Template.update(this.root, this.state);
  }
}

if (!customElements.get("hds-range-input")) {
  customElements.define("hds-range-input", HdsRangeInput);
}

declare global {
  interface HTMLElementTagNameMap {
    "hds-range-input": HdsRangeInput;
  }
}
