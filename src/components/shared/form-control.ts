import { setStringAttribute } from "./field.js";

type Control = HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement;

/**
 * A control in a shadow root has no form owner, so Enter does not submit on
 * its own. Safari ends IME input with keyCode 229 instead of isComposing.
 */
export const submitOnEnter = (
  event: KeyboardEvent,
  form: HTMLFormElement | null,
): void => {
  if (
    event.key === "Enter" &&
    !event.defaultPrevented &&
    !event.isComposing &&
    event.keyCode !== 229
  ) {
    form?.requestSubmit();
  }
};

export abstract class HdsFormControl<T extends Control> extends HTMLElement {
  static formAssociated = true;

  protected readonly root = this.attachShadow({
    mode: "open",
    delegatesFocus: true,
  });
  protected readonly internals = this.attachInternals();
  protected abstract readonly control: T;
  private formDisabled = false;

  connectedCallback(): void {
    this.addEventListener("invalid", this.handleReport);

    for (const control of this.controls) {
      control.addEventListener("input", this.handleInput);
      control.addEventListener("change", this.handleChange);
      control.addEventListener("blur", this.handleBlur);
      control.addEventListener("invalid", this.handleInvalid);
    }

    this.sync();
  }

  disconnectedCallback(): void {
    this.removeEventListener("invalid", this.handleReport);

    for (const control of this.controls) {
      control.removeEventListener("input", this.handleInput);
      control.removeEventListener("change", this.handleChange);
      control.removeEventListener("blur", this.handleBlur);
      control.removeEventListener("invalid", this.handleInvalid);
    }
  }

  attributeChangedCallback(
    name: string,
    oldValue: string | null,
    newValue: string | null,
  ): void {
    if (oldValue === newValue) {
      return;
    }

    if (name === "value") {
      this.syncValueFromAttribute(newValue || "");
    }

    this.sync();
  }

  get form(): HTMLFormElement | null {
    return this.internals.form;
  }

  get labels(): NodeList {
    return this.internals.labels;
  }

  get name(): string {
    return this.getAttribute("name") || "";
  }

  set name(value: string) {
    setStringAttribute(this, "name", value);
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

  get disabled(): boolean {
    return this.isDisabled;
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

  get value(): string {
    return this.control.value;
  }

  set value(value: string) {
    this.control.value = value;
    this.sync();
  }

  formResetCallback(): void {
    delete this.control.dataset.reported;
    this.resetControl();
  }

  protected resetControl(): void {
    this.value = this.getAttribute("value") || "";
  }

  formDisabledCallback(disabled: boolean): void {
    this.formDisabled = disabled;
    this.sync();
  }

  formStateRestoreCallback(state: string | File | FormData | null): void {
    if (typeof state === "string") {
      this.value = state;
    }
  }

  get errorMessage(): string {
    return this.getAttribute("error-message") || "";
  }

  set errorMessage(value: string) {
    setStringAttribute(this, "error-message", value);
  }

  get validity(): ValidityState {
    return this.control.validity;
  }

  get validationMessage(): string {
    return this.control.validationMessage;
  }

  get willValidate(): boolean {
    return this.internals.willValidate;
  }

  checkValidity(): boolean {
    this.syncValidity();
    return this.internals.checkValidity();
  }

  reportValidity(): boolean {
    this.syncValidity();
    return this.internals.reportValidity();
  }

  setCustomValidity(message: string): void {
    this.errorMessage = String(message);
  }

  override focus(options?: FocusOptions): void {
    this.control.focus(options);
  }

  /** Every native control inside. Most fields have only one. */
  protected get controls(): readonly T[] {
    return [this.control];
  }

  protected get isDisabled(): boolean {
    return (
      this.formDisabled ||
      this.hasAttribute("disabled") ||
      this.matches(":disabled")
    );
  }

  protected getFormValue(): string | File | FormData | null {
    return this.control.value;
  }

  protected syncValueFromAttribute(value: string): void {
    this.control.value = value;
  }

  protected abstract render(): void;

  protected syncValidity(): void {
    this.internals.setValidity(
      this.control.validity,
      this.control.validationMessage,
      this.control,
    );
  }

  protected sync(): void {
    this.render();
    this.internals.setFormValue(this.getFormValue());
    this.syncValidity();
  }

  private readonly handleInput = (): void => {
    this.sync();
  };

  private readonly handleChange = (): void => {
    this.control.dataset.reported = "";
    this.sync();
    this.dispatchEvent(new Event("change", { bubbles: true }));
  };

  private readonly handleBlur = (): void => {
    this.sync();
  };

  private readonly handleInvalid = (): void => {
    this.sync();
  };

  // The form checks the host, not the control inside, so this is the only sign
  // that someone sent the form without touching the field.
  private readonly handleReport = (): void => {
    this.control.dataset.reported = "";
    this.render();
  };
}
