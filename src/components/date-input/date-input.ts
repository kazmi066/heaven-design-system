import { find, setStringAttribute } from "../shared/field.js";
import { HdsFormControl } from "../shared/form-control.js";
import {
  DATE_INPUT_ORDERS,
  DATE_INVALID_MESSAGE,
  DATE_PARTS,
} from "./date-input.constants.js";
import Template from "./date-input.template.js";
import type {
  DateInputOrder,
  DateInputState,
  DatePart,
} from "./date-input.types.js";

const isDateInputOrder = (value: string): value is DateInputOrder =>
  DATE_INPUT_ORDERS.includes(value as DateInputOrder);

/** Returns YYYY-MM-DD, or nothing when the date is not on the calendar. */
const toIsoDate = (year: string, month: string, day: string): string => {
  if (
    !/^[1-9]\d{3}$/.test(year) ||
    ![month, day].every((v) => /^\d{1,2}$/.test(v))
  ) {
    return "";
  }

  const iso = `${year}-${month.padStart(2, "0")}-${day.padStart(2, "0")}`;
  const date = new Date(`${iso}T00:00:00Z`);

  // Some browsers roll 31 February over to March instead of rejecting it.
  return !Number.isNaN(date.getTime()) && date.toISOString().startsWith(iso)
    ? iso
    : "";
};

export class HdsDateInput extends HdsFormControl<HTMLInputElement> {
  static observedAttributes = [
    "label",
    "hint",
    "name",
    "value",
    "order",
    "autocomplete",
    "day-label",
    "month-label",
    "year-label",
    "error-message",
    "invalid-message",
    "disabled",
    "required",
  ];

  private readonly inputs: Record<DatePart, HTMLInputElement>;
  private showsProblem = false;

  constructor() {
    super();
    this.root.innerHTML = Template.render();
    this.inputs = {
      day: find<HTMLInputElement>(this.root, "#day"),
      month: find<HTMLInputElement>(this.root, "#month"),
      year: find<HTMLInputElement>(this.root, "#year"),
    };
  }

  override connectedCallback(): void {
    super.connectedCallback();
    this.addEventListener("invalid", this.handleHostInvalid);
    this.root.addEventListener("input", this.handleEdit);
    this.root.addEventListener("focusout", this.handleLeave);
    this.root.addEventListener("keydown", this.handleKeydown);
  }

  override disconnectedCallback(): void {
    super.disconnectedCallback();
    this.removeEventListener("invalid", this.handleHostInvalid);
    this.root.removeEventListener("input", this.handleEdit);
    this.root.removeEventListener("focusout", this.handleLeave);
    this.root.removeEventListener("keydown", this.handleKeydown);
  }

  override get value(): string {
    const { year, month, day } = this.inputs;
    return toIsoDate(year.value.trim(), month.value.trim(), day.value.trim());
  }

  override set value(value: string) {
    this.syncValueFromAttribute(value);
    this.showsProblem = false;
    this.sync();
  }

  get order(): DateInputOrder {
    const order = this.getAttribute("order") || "";
    return isDateInputOrder(order) ? order : "dmy";
  }

  set order(value: DateInputOrder) {
    setStringAttribute(this, "order", value);
  }

  get autocomplete(): string {
    return this.getAttribute("autocomplete") || "";
  }

  set autocomplete(value: string) {
    setStringAttribute(this, "autocomplete", value);
  }

  get invalidMessage(): string {
    return this.getAttribute("invalid-message") || DATE_INVALID_MESSAGE;
  }

  set invalidMessage(value: string) {
    setStringAttribute(this, "invalid-message", value);
  }

  override get validity(): ValidityState {
    return this.internals.validity;
  }

  override get validationMessage(): string {
    return this.internals.validationMessage;
  }

  protected get control(): HTMLInputElement {
    return this.controls[0] as HTMLInputElement;
  }

  protected override get controls(): readonly HTMLInputElement[] {
    return DATE_PARTS[this.order].map((part) => this.inputs[part]);
  }

  protected override getFormValue(): string {
    return this.value;
  }

  protected override syncValueFromAttribute(value: string): void {
    const [year = "", month = "", day = ""] = toIsoDate(
      value.slice(0, 4),
      value.slice(5, 7),
      value.slice(8),
    ).split("-");

    this.inputs.year.value = year;
    this.inputs.month.value = month.replace(/^0/, "");
    this.inputs.day.value = day.replace(/^0/, "");
  }

  protected render(): void {
    const [, problem] = this.problem;

    Template.update(this.root, {
      label: this.label,
      hint: this.hint,
      partLabels: {
        day: this.getAttribute("day-label") || "Day",
        month: this.getAttribute("month-label") || "Month",
        year: this.getAttribute("year-label") || "Year",
      },
      parts: DATE_PARTS[this.order],
      autocomplete: this.autocomplete,
      message: this.errorMessage || (this.showsProblem ? problem : ""),
      disabled: this.isDisabled,
      required: this.required,
    } satisfies DateInputState);
  }

  protected override syncValidity(): void {
    const [flags, message] = this.problem;
    this.internals.setValidity(flags, message, this.control);
  }

  private get isEmpty(): boolean {
    return this.controls.every((input) => !input.value.trim());
  }

  private get problem(): [ValidityStateFlags, string] {
    if (this.errorMessage) {
      return [{ customError: true }, this.errorMessage];
    }

    if (this.isEmpty) {
      // The browser already has this message in the person's language.
      return this.required
        ? [
            { valueMissing: true },
            this.control.validationMessage || this.invalidMessage,
          ]
        : [{}, ""];
    }

    return this.value ? [{}, ""] : [{ badInput: true }, this.invalidMessage];
  }

  private readonly handleHostInvalid = (): void => {
    this.showsProblem = true;
    this.render();
  };

  // Once the date is right, stay quiet until the person leaves the field again.
  private readonly handleEdit = (): void => {
    if (this.showsProblem && this.internals.validity.valid) {
      this.showsProblem = false;
    }
  };

  private readonly handleLeave = (event: Event): void => {
    const next = (event as FocusEvent).relatedTarget;

    if (next instanceof Node && this.root.contains(next)) {
      return;
    }

    if (!this.isEmpty) {
      this.showsProblem = true;
      this.render();
    }
  };

  // Shadow inputs have no form owner, so Enter does not submit on its own.
  private readonly handleKeydown = (event: Event): void => {
    const { key, defaultPrevented } = event as KeyboardEvent;

    if (key === "Enter" && !defaultPrevented) {
      this.internals.form?.requestSubmit();
    }
  };
}

if (!customElements.get("hds-date-input")) {
  customElements.define("hds-date-input", HdsDateInput);
}

declare global {
  interface HTMLElementTagNameMap {
    "hds-date-input": HdsDateInput;
  }
}
