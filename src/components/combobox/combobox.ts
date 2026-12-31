import { find, setStringAttribute } from "../shared/field.js";
import { EMPTY_LABEL, RESULTS_LABEL } from "../shared/filter.constants.js";
import { countMessage, matches, normalize } from "../shared/filter.js";
import { HdsFormControl, submitOnEnter } from "../shared/form-control.js";
import { COMBOBOX_INVALID_MESSAGE } from "./combobox.constants.js";
import Template from "./combobox.template.js";
import type { ComboboxOption, ComboboxState } from "./combobox.types.js";

export class HdsCombobox extends HdsFormControl<HTMLInputElement> {
  static observedAttributes = [
    "label",
    "hint",
    "name",
    "value",
    "placeholder",
    "autocomplete",
    "aria-label",
    "error-message",
    "invalid-message",
    "empty-label",
    "disabled",
    "required",
  ];

  protected readonly control: HTMLInputElement;
  private readonly popup: HTMLElement;
  private readonly list: HTMLElement;
  private readonly status: HTMLElement;
  private readonly observer = new MutationObserver(() => {
    this.readOptions();
    this.sync();
  });
  private options: ComboboxOption[] = [];
  private shown: ComboboxOption[] = [];
  private selected: ComboboxOption | null = null;
  /** A value that was set before its option was on the page. */
  private pending: string | null = null;
  private activeIndex = -1;

  constructor() {
    super();
    this.root.innerHTML = Template.render();
    this.control = find<HTMLInputElement>(this.root, "#control");
    this.popup = find<HTMLElement>(this.root, "[data-popup]");
    this.list = find<HTMLElement>(this.root, "[data-list]");
    this.status = find<HTMLElement>(this.root, "[data-status]");
  }

  override connectedCallback(): void {
    // Runs before the shared listener, which reads the value this one sets.
    this.control.addEventListener("input", this.handleTyping);
    this.control.addEventListener("keydown", this.handleKeydown);
    this.control.addEventListener("blur", this.handleLeave);
    find(this.root, "[data-field]").addEventListener("click", this.handleClick);
    this.popup.addEventListener("mousedown", this.handleListPress);
    this.list.addEventListener("click", this.handleListClick);
    this.observer.observe(this, {
      childList: true,
      subtree: true,
      characterData: true,
      attributes: true,
      attributeFilter: ["value", "disabled"],
    });
    this.readOptions();
    super.connectedCallback();
  }

  override disconnectedCallback(): void {
    super.disconnectedCallback();
    this.observer.disconnect();
    this.control.removeEventListener("input", this.handleTyping);
    this.control.removeEventListener("keydown", this.handleKeydown);
    this.control.removeEventListener("blur", this.handleLeave);
    find(this.root, "[data-field]").removeEventListener(
      "click",
      this.handleClick,
    );
    this.popup.removeEventListener("mousedown", this.handleListPress);
    this.list.removeEventListener("click", this.handleListClick);
    this.hideList();
  }

  override get value(): string {
    return this.selected?.value ?? this.pending ?? "";
  }

  override set value(value: string) {
    this.syncValueFromAttribute(value);
    this.sync();
  }

  get placeholder(): string {
    return this.getAttribute("placeholder") || "";
  }

  set placeholder(value: string) {
    setStringAttribute(this, "placeholder", value);
  }

  get invalidMessage(): string {
    return this.getAttribute("invalid-message") || COMBOBOX_INVALID_MESSAGE;
  }

  set invalidMessage(value: string) {
    setStringAttribute(this, "invalid-message", value);
  }

  get open(): boolean {
    return this.popup.matches(":popover-open");
  }

  protected override getFormValue(): string {
    return this.value;
  }

  protected override syncValueFromAttribute(value: string): void {
    this.selected =
      this.options.find((option) => option.value === value) ?? null;
    this.pending = this.selected || !value ? null : value;
    this.control.value = this.selected?.label ?? "";
  }

  protected render(): void {
    const unmatched = this.control.value.trim() !== "" && !this.selected;

    Template.update(this.root, {
      label: this.label,
      hint: this.hint,
      name: this.name,
      placeholder: this.placeholder,
      autocomplete: this.getAttribute("autocomplete") || "",
      ariaLabel: this.getAttribute("aria-label") || "",
      errorMessage: this.errorMessage,
      problem: unmatched ? this.invalidMessage : "",
      emptyLabel: this.getAttribute("empty-label") || EMPTY_LABEL,
      disabled: this.isDisabled,
      required: this.required,
    } satisfies ComboboxState);
  }

  private readOptions(): void {
    this.options = Array.from(this.querySelectorAll("option"), (option) => ({
      value: option.value,
      label: option.label,
      disabled: option.disabled,
    }));

    const value = this.pending ?? this.selected?.value;
    if (value !== undefined) {
      this.syncValueFromAttribute(value);
    }

    if (this.open) {
      this.showList(this.control.value);
    }
  }

  private showList(query = ""): void {
    const text = normalize(query);
    this.shown = this.options.filter(({ label }) => matches(label, text));
    Template.updateList(this.root, this.shown, this.selected?.value ?? null);

    if (!this.open) {
      this.popup.showPopover();
      this.control.ariaExpanded = "true";
    }

    this.activate(
      text
        ? this.shown.findIndex(({ disabled }) => !disabled)
        : this.shown.findIndex((option) => option === this.selected),
    );
    this.status.textContent = this.shown.length
      ? countMessage(
          this.getAttribute("results-label") || RESULTS_LABEL,
          this.shown.length,
        )
      : this.getAttribute("empty-label") || EMPTY_LABEL;
  }

  private hideList(): void {
    if (this.open) {
      this.popup.hidePopover();
    }

    this.control.ariaExpanded = "false";
    this.status.textContent = "";
    this.activate(-1);
  }

  private activate(index: number): void {
    this.activeIndex = index;
    const active = this.list.children[index];

    for (const option of this.list.children) {
      option.toggleAttribute("data-active", option === active);
    }

    setStringAttribute(this.control, "aria-activedescendant", active?.id ?? "");
    active?.scrollIntoView({ block: "nearest" });
  }

  private move(step: 1 | -1): void {
    const { shown } = this;
    let index = this.activeIndex;

    if (index === -1 && step === -1) {
      index = 0;
    }

    for (let tries = 0; tries < shown.length; tries += 1) {
      index = (index + step + shown.length) % shown.length;

      if (!shown[index]?.disabled) {
        this.activate(index);
        return;
      }
    }
  }

  private pick(option: ComboboxOption | undefined): void {
    if (!option || option.disabled) {
      return;
    }

    this.selected = option;
    this.pending = null;
    this.control.value = option.label;
    this.hideList();
    this.dispatchEvent(new Event("input", { bubbles: true, composed: true }));
    this.control.dispatchEvent(new Event("change"));
  }

  private readonly handleTyping = (): void => {
    const text = normalize(this.control.value);
    this.pending = null;
    this.selected =
      this.options.find(
        ({ label, disabled }) => !disabled && normalize(label) === text,
      ) ?? null;
    this.showList(this.control.value);
  };

  private readonly handleClick = (): void => {
    if (this.isDisabled) {
      return;
    }

    if (this.open) {
      this.hideList();
    } else {
      this.control.focus();
      this.showList();
    }
  };

  private readonly handleKeydown = (event: KeyboardEvent): void => {
    if (event.isComposing) {
      return;
    }

    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault();
      const step = event.key === "ArrowDown" ? 1 : -1;

      if (!this.open) {
        this.showList();

        if (this.activeIndex !== -1) {
          return;
        }
      }

      this.move(step);
    } else if (event.key === "Enter" && this.open && this.activeIndex !== -1) {
      event.preventDefault();
      this.pick(this.shown[this.activeIndex]);
    } else if (event.key === "Escape" && this.open) {
      // Stops here, so Escape does not also close a dialog around the field.
      event.preventDefault();
      event.stopPropagation();
      this.hideList();
    } else {
      submitOnEnter(event, this.form);
    }
  };

  private readonly handleLeave = (): void => {
    this.hideList();
  };

  // Keeps focus in the field while someone presses or scrolls the list.
  private readonly handleListPress = (event: Event): void => {
    event.preventDefault();
  };

  private readonly handleListClick = (event: Event): void => {
    const target = event.target instanceof Element ? event.target : null;
    const option = target?.closest('[role="option"]');

    if (option) {
      this.pick(this.shown[Array.from(this.list.children).indexOf(option)]);
    }
  };
}

if (!customElements.get("hds-combobox")) {
  customElements.define("hds-combobox", HdsCombobox);
}

declare global {
  interface HTMLElementTagNameMap {
    "hds-combobox": HdsCombobox;
  }
}
