import Template from "./text-input.template.js";
import { TEXT_INPUT_TYPES } from "./text-input.constants.js";
import { find, setStringAttribute } from "../shared/field.js";
import { HdsFormControl } from "../shared/form-control.js";
import type { TextInputState, TextInputType } from "./text-input.types.js";

const isTextInputType = (value: string): value is TextInputType =>
  TEXT_INPUT_TYPES.includes(value as TextInputType);

let textInputInstance = 0;

export class HdsTextInput extends HdsFormControl<HTMLInputElement> {
  static observedAttributes = [
    "label",
    "hint",
    "type",
    "name",
    "placeholder",
    "autocomplete",
    "inputmode",
    "pattern",
    "minlength",
    "maxlength",
    "enterkeyhint",
    "autocapitalize",
    "spellcheck",
    "value",
    "aria-label",
    "error-message",
    "disabled",
    "readonly",
    "required",
  ];

  protected readonly control: HTMLInputElement;
  private readonly toggle: HTMLButtonElement;
  private passwordVisible = false;

  constructor() {
    super();
    const instanceId = ++textInputInstance;

    this.root.innerHTML = Template.render({
      controlId: `hds-text-input-${instanceId}-control`,
      hintId: `hds-text-input-${instanceId}-hint`,
      errorId: `hds-text-input-${instanceId}-error`,
    });
    this.control = find<HTMLInputElement>(this.root, "input");
    this.toggle = find<HTMLButtonElement>(this.root, "[data-password-toggle]");
  }

  override connectedCallback(): void {
    super.connectedCallback();
    this.control.addEventListener("keydown", this.handleKeydown);
    this.toggle.addEventListener("click", this.handleToggle);
  }

  override disconnectedCallback(): void {
    super.disconnectedCallback();
    this.control.removeEventListener("keydown", this.handleKeydown);
    this.toggle.removeEventListener("click", this.handleToggle);
  }

  override attributeChangedCallback(
    name: string,
    oldValue: string | null,
    newValue: string | null,
  ): void {
    if (name === "type" && newValue !== "password") {
      this.passwordVisible = false;
    }

    super.attributeChangedCallback(name, oldValue, newValue);
  }

  override formResetCallback(): void {
    this.passwordVisible = false;
    super.formResetCallback();
  }

  get type(): TextInputType {
    const type = this.getAttribute("type") || "text";
    return isTextInputType(type) ? type : "text";
  }

  set type(value: TextInputType) {
    setStringAttribute(this, "type", value);
  }

  get placeholder(): string {
    return this.getAttribute("placeholder") || "";
  }

  set placeholder(value: string) {
    setStringAttribute(this, "placeholder", value);
  }

  get autocomplete(): string {
    return this.getAttribute("autocomplete") || "";
  }

  set autocomplete(value: string) {
    setStringAttribute(this, "autocomplete", value);
  }

  get readOnly(): boolean {
    return this.hasAttribute("readonly");
  }

  set readOnly(value: boolean) {
    this.toggleAttribute("readonly", Boolean(value));
  }

  get pattern(): string {
    return this.getAttribute("pattern") || "";
  }

  set pattern(value: string) {
    setStringAttribute(this, "pattern", value);
  }

  select(): void {
    this.control.select();
  }

  setSelectionRange(
    start: number | null,
    end: number | null,
    direction?: "forward" | "backward" | "none",
  ): void {
    this.control.setSelectionRange(start, end, direction);
  }

  private get state(): TextInputState {
    return {
      label: this.label,
      hint: this.hint,
      type: this.type,
      name: this.name,
      placeholder: this.placeholder,
      autocomplete: this.autocomplete,
      inputmode: this.getAttribute("inputmode") || "",
      pattern: this.pattern,
      minlength: this.getAttribute("minlength") || "",
      maxlength: this.getAttribute("maxlength") || "",
      enterkeyhint: this.getAttribute("enterkeyhint") || "",
      autocapitalize: this.getAttribute("autocapitalize") || "",
      spellcheck: this.getAttribute("spellcheck") || "",
      ariaLabel: this.getAttribute("aria-label") || "",
      errorMessage: this.errorMessage,
      passwordVisible: this.passwordVisible,
      disabled: this.isDisabled,
      readonly: this.readOnly,
      required: this.required,
    };
  }

  protected render(): void {
    Template.update(this.root, this.state);
  }

  // A shadow input has no form owner, so Enter does not submit on its own.
  // Pair isComposing with keyCode === 229 for Safari IME confirmation Enter.
  private readonly handleKeydown = (event: KeyboardEvent): void => {
    if (
      event.defaultPrevented ||
      event.key !== "Enter" ||
      event.isComposing ||
      event.keyCode === 229
    ) {
      return;
    }

    this.internals.form?.requestSubmit();
  };

  private readonly handleToggle = (): void => {
    if (this.type !== "password") {
      return;
    }

    this.passwordVisible = !this.passwordVisible;
    this.sync();
  };
}

if (!customElements.get("hds-text-input")) {
  customElements.define("hds-text-input", HdsTextInput);
}

declare global {
  interface HTMLElementTagNameMap {
    "hds-text-input": HdsTextInput;
  }
}
