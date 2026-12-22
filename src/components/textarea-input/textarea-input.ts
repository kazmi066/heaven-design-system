import { find, setStringAttribute } from "../shared/field.js";
import { HdsFormControl } from "../shared/form-control.js";
import Template from "./textarea-input.template.js";
import type { TextareaInputState } from "./textarea-input.types.js";

let textareaInputInstance = 0;

const parseRows = (raw: string | null): number => {
  if (!raw || !raw.trim()) {
    return 3;
  }

  const parsed = Number.parseInt(raw, 10);
  return Number.isFinite(parsed) && parsed > 0 ? parsed : 3;
};

export class HdsTextareaInput extends HdsFormControl<HTMLTextAreaElement> {
  static observedAttributes = [
    "label",
    "hint",
    "name",
    "placeholder",
    "autocomplete",
    "maxlength",
    "minlength",
    "wrap",
    "enterkeyhint",
    "autocapitalize",
    "spellcheck",
    "value",
    "aria-label",
    "error-message",
    "rows",
    "readonly",
    "disabled",
    "required",
  ];

  protected readonly control: HTMLTextAreaElement;

  constructor() {
    super();
    const instanceId = ++textareaInputInstance;

    this.root.innerHTML = Template.render({
      controlId: `hds-textarea-input-${instanceId}-control`,
      hintId: `hds-textarea-input-${instanceId}-hint`,
      errorId: `hds-textarea-input-${instanceId}-error`,
    });
    this.control = find<HTMLTextAreaElement>(this.root, "textarea");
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

  get rows(): number {
    return parseRows(this.getAttribute("rows"));
  }

  set rows(value: number) {
    const parsed = Math.floor(Number(value));
    if (Number.isFinite(parsed) && parsed > 0) {
      this.setAttribute("rows", String(parsed));
    } else {
      this.removeAttribute("rows");
    }
  }

  get readOnly(): boolean {
    return this.hasAttribute("readonly");
  }

  set readOnly(value: boolean) {
    this.toggleAttribute("readonly", Boolean(value));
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

  private get state(): TextareaInputState {
    return {
      label: this.label,
      hint: this.hint,
      name: this.name,
      placeholder: this.placeholder,
      autocomplete: this.autocomplete,
      maxlength: this.getAttribute("maxlength") || "",
      minlength: this.getAttribute("minlength") || "",
      wrap: this.getAttribute("wrap") || "",
      enterkeyhint: this.getAttribute("enterkeyhint") || "",
      autocapitalize: this.getAttribute("autocapitalize") || "",
      spellcheck: this.getAttribute("spellcheck") || "",
      ariaLabel: this.getAttribute("aria-label") || "",
      errorMessage: this.errorMessage,
      rows: this.rows,
      readonly: this.readOnly,
      disabled: this.isDisabled,
      required: this.required,
    };
  }

  protected render(): void {
    Template.update(this.root, this.state);
  }
}

if (!customElements.get("hds-textarea-input")) {
  customElements.define("hds-textarea-input", HdsTextareaInput);
}

declare global {
  interface HTMLElementTagNameMap {
    "hds-textarea-input": HdsTextareaInput;
  }
}
