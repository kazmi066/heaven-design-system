import Template from "./select-input.template.js";
import { find, setStringAttribute } from "../shared/field.js";
import { HdsFormControl } from "../shared/form-control.js";
import type {
  SelectEntry,
  SelectInputState,
  SelectOption,
} from "./select-input.types.js";

let selectInputInstance = 0;

const parseOption = (el: Element): SelectOption => ({
  value: el.getAttribute("value") ?? (el.textContent?.trim() || ""),
  label: el.textContent ?? "",
  disabled: el.hasAttribute("disabled"),
  selected: el.hasAttribute("selected"),
});

const parseEntries = (host: Element): SelectEntry[] => {
  const entries: SelectEntry[] = [];

  for (const child of Array.from(host.children)) {
    const tag = child.tagName.toLowerCase();

    if (tag === "hr") {
      entries.push({ kind: "divider" });
    } else if (tag === "optgroup") {
      entries.push({
        kind: "group",
        label: child.getAttribute("label") || "",
        disabled: child.hasAttribute("disabled"),
        options: Array.from(child.children)
          .filter((el) => el.tagName.toLowerCase() === "option")
          .map(parseOption),
      });
    } else if (tag === "option") {
      entries.push({ kind: "option", ...parseOption(child) });
    }
  }

  return entries;
};

export class HdsSelectInput extends HdsFormControl<HTMLSelectElement> {
  static observedAttributes = [
    "label",
    "hint",
    "name",
    "placeholder",
    "autocomplete",
    "value",
    "aria-label",
    "error-message",
    "disabled",
    "required",
  ];

  protected readonly control: HTMLSelectElement;
  private readonly observer = new MutationObserver(() => {
    this.syncOptions(null);
    this.sync();
  });
  private pendingValue: string | null = null;
  private optionsSignature = "";

  constructor() {
    super();
    const instanceId = ++selectInputInstance;

    this.root.innerHTML = Template.render({
      controlId: `hds-select-input-${instanceId}-control`,
      hintId: `hds-select-input-${instanceId}-hint`,
      errorId: `hds-select-input-${instanceId}-error`,
    });
    this.control = find<HTMLSelectElement>(this.root, "select");
  }

  override connectedCallback(): void {
    this.observer.observe(this, {
      childList: true,
      subtree: true,
      characterData: true,
      attributes: true,
      attributeFilter: ["value", "disabled", "selected", "label"],
    });
    this.syncOptions(this.pendingValue ?? this.getAttribute("value"));
    this.pendingValue = null;
    super.connectedCallback();
  }

  override disconnectedCallback(): void {
    this.observer.disconnect();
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

    if (name === "placeholder") {
      this.optionsSignature = "";
      this.syncOptions(null);
    }

    super.attributeChangedCallback(name, oldValue, newValue);
  }

  override get value(): string {
    return this.control.value;
  }

  override set value(value: string) {
    if (this.control.options.length === 0) {
      this.pendingValue = value;
      return;
    }

    this.control.value = value;
    this.sync();
  }

  protected override resetControl(): void {
    const attrValue = this.getAttribute("value");

    if (attrValue !== null) {
      this.control.value = attrValue;
    } else {
      const defaultOption = Array.from(this.control.options).find(
        (opt) => opt.defaultSelected,
      );
      if (defaultOption) {
        this.control.value = defaultOption.value;
      } else if (this.control.options.length > 0) {
        this.control.selectedIndex = 0;
      }
    }

    this.sync();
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

  get options(): HTMLOptionsCollection {
    return this.control.options;
  }

  get selectedIndex(): number {
    return this.control.selectedIndex;
  }

  set selectedIndex(value: number) {
    this.control.selectedIndex = value;
    this.sync();
  }

  protected override syncValueFromAttribute(value: string): void {
    if (this.control.options.length === 0) {
      this.pendingValue = value;
      return;
    }

    this.control.value = value;
  }

  private syncOptions(preferredValue: string | null): void {
    const entries = parseEntries(this);
    const placeholder = this.placeholder;
    const signature = JSON.stringify([placeholder, entries]);

    if (signature !== this.optionsSignature) {
      this.optionsSignature = signature;
      Template.syncOptions(this.root, placeholder, entries, preferredValue);
    } else if (preferredValue !== null) {
      const hasMatch = Array.from(this.control.options).some(
        (opt) => opt.value === preferredValue,
      );
      if (hasMatch) {
        this.control.value = preferredValue;
      }
    }
  }

  private get state(): SelectInputState {
    return {
      label: this.label,
      hint: this.hint,
      name: this.name,
      placeholder: this.placeholder,
      autocomplete: this.autocomplete,
      ariaLabel: this.getAttribute("aria-label") || "",
      errorMessage: this.errorMessage,
      entries: parseEntries(this),
      disabled: this.isDisabled,
      required: this.required,
    };
  }

  protected render(): void {
    Template.update(this.root, this.state);
  }
}

if (!customElements.get("hds-select-input")) {
  customElements.define("hds-select-input", HdsSelectInput);
}

declare global {
  interface HTMLElementTagNameMap {
    "hds-select-input": HdsSelectInput;
  }
}
