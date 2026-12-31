import { find, setStringAttribute } from "../shared/field.js";
import { HdsFormControl } from "../shared/form-control.js";
import Template from "./file-input.template.js";
import type { FileInputState } from "./file-input.types.js";

let fileInputInstance = 0;

export class HdsFileInput extends HdsFormControl<HTMLInputElement> {
  static observedAttributes = [
    "label",
    "hint",
    "name",
    "accept",
    "multiple",
    "aria-label",
    "error-message",
    "disabled",
    "required",
  ];

  protected readonly control: HTMLInputElement;

  constructor() {
    super();
    const instanceId = ++fileInputInstance;

    this.root.innerHTML = Template.render({
      controlId: `hds-file-input-${instanceId}-control`,
      hintId: `hds-file-input-${instanceId}-hint`,
      errorId: `hds-file-input-${instanceId}-error`,
    });
    this.control = find<HTMLInputElement>(this.root, "input");
  }

  get files(): FileList | null {
    return this.control.files;
  }

  set files(value: FileList | null) {
    this.control.files = value;
    this.sync();
  }

  get accept(): string {
    return this.getAttribute("accept") || "";
  }

  set accept(value: string) {
    setStringAttribute(this, "accept", value);
  }

  get multiple(): boolean {
    return this.hasAttribute("multiple");
  }

  set multiple(value: boolean) {
    this.toggleAttribute("multiple", Boolean(value));
  }

  // A script can clear a file input but never fill it from a string.
  protected override resetControl(): void {
    this.value = "";
  }

  protected override getFormValue(): FormData | null {
    if (!this.name) {
      return null;
    }

    const data = new FormData();
    const files = [...(this.files ?? [])];

    // A native file input sends an empty file when nothing was chosen.
    for (const file of files.length ? files : [new File([], "")]) {
      data.append(this.name, file);
    }

    return data;
  }

  private get state(): FileInputState {
    return {
      label: this.label,
      hint: this.hint,
      name: this.name,
      accept: this.accept,
      multiple: this.multiple,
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

if (!customElements.get("hds-file-input")) {
  customElements.define("hds-file-input", HdsFileInput);
}

declare global {
  interface HTMLElementTagNameMap {
    "hds-file-input": HdsFileInput;
  }
}
