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
    "counter",
    "counter-label",
    "rows",
    "readonly",
    "disabled",
    "required",
  ];

  protected readonly control: HTMLTextAreaElement;
  private counterTimer: ReturnType<typeof setTimeout> | undefined;

  constructor() {
    super();
    const instanceId = ++textareaInputInstance;

    this.root.innerHTML = Template.render({
      controlId: `hds-textarea-input-${instanceId}-control`,
      hintId: `hds-textarea-input-${instanceId}-hint`,
      errorId: `hds-textarea-input-${instanceId}-error`,
      counterId: `hds-textarea-input-${instanceId}-counter`,
    });
    this.control = find<HTMLTextAreaElement>(this.root, "textarea");
  }

  override connectedCallback(): void {
    // Added before the shared input handler, so the timer is already running
    // when that handler renders.
    this.control.addEventListener("input", this.delayCounter);
    super.connectedCallback();
  }

  override disconnectedCallback(): void {
    super.disconnectedCallback();
    this.control.removeEventListener("input", this.delayCounter);
    clearTimeout(this.counterTimer);
    this.counterTimer = undefined;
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

  get counter(): boolean {
    return this.hasAttribute("counter");
  }

  set counter(value: boolean) {
    this.toggleAttribute("counter", Boolean(value));
  }

  get counterLabel(): string {
    return this.getAttribute("counter-label") || "Characters left";
  }

  set counterLabel(value: string) {
    setStringAttribute(this, "counter-label", value);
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
      counter: this.counterText,
      announceCounter: this.counterTimer === undefined,
      rows: this.rows,
      readonly: this.readOnly,
      disabled: this.isDisabled,
      required: this.required,
    };
  }

  private get counterText(): string {
    const limit = Number.parseInt(this.getAttribute("maxlength") || "", 10);

    if (!this.counter || !(limit >= 0)) {
      return "";
    }

    const left = Math.max(0, limit - this.control.value.length);
    return `${this.counterLabel}: ${left}`;
  }

  protected render(): void {
    Template.update(this.root, this.state);
  }

  // Screen readers hear the count after a pause, not on every key.
  private readonly delayCounter = (): void => {
    clearTimeout(this.counterTimer);
    this.counterTimer = setTimeout(() => {
      this.counterTimer = undefined;
      this.render();
    }, 1000);
  };
}

if (!customElements.get("hds-textarea-input")) {
  customElements.define("hds-textarea-input", HdsTextareaInput);
}

declare global {
  interface HTMLElementTagNameMap {
    "hds-textarea-input": HdsTextareaInput;
  }
}
