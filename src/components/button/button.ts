import { find, setStringAttribute } from "../shared/field.js";
import Template from "./button.template.js";
import { BUTTON_TYPES } from "./button.constants.js";
import type { ButtonState, ButtonType } from "./button.types.js";

const includes = <T extends string>(
  values: readonly T[],
  value: string,
): value is T => values.includes(value as T);

const hasInvokerCommands = Object.hasOwn(
  HTMLButtonElement.prototype,
  "commandForElement",
);

export class HdsButton extends HTMLElement {
  static formAssociated = true;
  static observedAttributes = [
    "type",
    "disabled",
    "loading",
    "loading-label",
    "command",
    "commandfor",
    "name",
    "value",
    "aria-label",
    "aria-pressed",
    "aria-expanded",
    "aria-haspopup",
  ];

  private readonly root: ShadowRoot;
  private readonly button: HTMLButtonElement;
  private readonly internals = this.attachInternals();
  private formDisabled = false;

  constructor() {
    super();
    this.root = this.attachShadow({ mode: "open", delegatesFocus: true });
    this.root.innerHTML = Template.render();
    this.button = find<HTMLButtonElement>(this.root, ".hds-button");
  }

  connectedCallback(): void {
    this.addEventListener("click", this.handleHostClick, true);
    this.root.addEventListener("click", this.handleClick);
    this.sync();
  }

  disconnectedCallback(): void {
    this.removeEventListener("click", this.handleHostClick, true);
    this.root.removeEventListener("click", this.handleClick);
  }

  formDisabledCallback(disabled: boolean): void {
    this.formDisabled = disabled;
    this.sync();
  }

  attributeChangedCallback(
    _name: string,
    oldValue: string | null,
    newValue: string | null,
  ): void {
    if (oldValue !== newValue && this.root.hasChildNodes()) {
      this.sync();
    }
  }

  get form(): HTMLFormElement | null {
    return this.internals.form;
  }

  get type(): ButtonType {
    const type = this.getAttribute("type") || "button";
    return includes(BUTTON_TYPES, type) ? type : "button";
  }

  set type(value: ButtonType) {
    setStringAttribute(this, "type", value);
  }

  get disabled(): boolean {
    return (
      this.formDisabled ||
      this.hasAttribute("disabled") ||
      this.matches(":disabled")
    );
  }

  set disabled(value: boolean) {
    this.toggleAttribute("disabled", Boolean(value));
  }

  get loading(): boolean {
    return this.hasAttribute("loading");
  }

  set loading(value: boolean) {
    this.toggleAttribute("loading", Boolean(value));
  }

  get loadingLabel(): string {
    return this.getAttribute("loading-label") || "Loading…";
  }

  set loadingLabel(value: string) {
    setStringAttribute(this, "loading-label", value);
  }

  get name(): string {
    return this.getAttribute("name") || "";
  }

  set name(value: string) {
    setStringAttribute(this, "name", value);
  }

  get value(): string {
    return this.getAttribute("value") || "";
  }

  set value(value: string) {
    setStringAttribute(this, "value", value);
  }

  get command(): string {
    return this.getAttribute("command") || "";
  }

  set command(value: string) {
    setStringAttribute(this, "command", value);
  }

  get commandFor(): string {
    return this.getAttribute("commandfor") || "";
  }

  set commandFor(value: string) {
    setStringAttribute(this, "commandfor", value);
  }

  private get state(): ButtonState {
    return {
      type: this.type,
      disabled: this.disabled,
      loading: this.loading,
      loadingLabel: this.loadingLabel,
      ariaLabel: this.getAttribute("aria-label") || "",
      ariaPressed: this.getAttribute("aria-pressed") || "",
      ariaExpanded: this.getAttribute("aria-expanded") || "",
      ariaHaspopup: this.getAttribute("aria-haspopup") || "",
    };
  }

  private syncCommand(): void {
    if (!hasInvokerCommands) {
      return;
    }

    const commandFor = this.commandFor;

    if (commandFor) {
      const scope = this.getRootNode() as Document | ShadowRoot;
      this.button.command = this.command;
      this.button.commandForElement =
        "getElementById" in scope ? scope.getElementById(commandFor) : null;
    } else {
      this.button.command = "";
      this.button.commandForElement = null;
    }
  }

  private readonly handleHostClick = (event: MouseEvent): void => {
    if (this.disabled || this.loading) {
      event.preventDefault();
      event.stopImmediatePropagation();
    }
  };

  // The inner button sits in the shadow tree and has no form owner, so the
  // host submits or resets its form and forwards invoker commands.
  private readonly handleClick = (): void => {
    const { type, disabled, loading } = this.state;

    if (disabled || loading) {
      return;
    }

    const commandFor = this.commandFor;

    if (commandFor) {
      const scope = this.getRootNode() as Document | ShadowRoot;
      const target =
        "getElementById" in scope ? scope.getElementById(commandFor) : null;

      if (hasInvokerCommands) {
        this.button.command = this.command;
        this.button.commandForElement = target;
      } else if (target && this.command) {
        this.dispatchFallbackCommand(target, this.command);
      }
    } else if (hasInvokerCommands) {
      this.button.command = "";
      this.button.commandForElement = null;
    }

    const { form } = this.internals;

    if (!form) {
      return;
    }

    if (type === "submit") {
      if (this.name) {
        this.internals.setFormValue(this.value);
      }
      try {
        form.requestSubmit();
      } finally {
        this.internals.setFormValue(null);
      }
    } else if (type === "reset") {
      form.reset();
    }
  };

  private dispatchFallbackCommand(target: Element, command: string): void {
    if (target instanceof HTMLDialogElement) {
      if (command === "show-modal") {
        target.showModal();
        return;
      }
      if (command === "close") {
        target.close(this.value);
        return;
      }
    }

    const event = new Event("command") as CommandEvent;
    Object.defineProperties(event, {
      command: { value: command },
      source: { value: this },
    });
    target.dispatchEvent(event);
  }

  private sync(): void {
    Template.update(this.root, this.state);
    this.syncCommand();
  }
}

if (!customElements.get("hds-button")) {
  customElements.define("hds-button", HdsButton);
}

declare global {
  interface HTMLElementTagNameMap {
    "hds-button": HdsButton;
  }
}
