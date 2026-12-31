import { setStringAttribute } from "../shared/field.js";
import Template from "./fieldset.template.js";
import type { FieldsetState } from "./fieldset.types.js";

export class HdsFieldset extends HTMLElement {
  static observedAttributes = ["label", "hint", "error-message"];

  private readonly root: ShadowRoot;
  private readonly reportedRadios = new Set<HTMLInputElement>();
  private rootNode?: Node;

  constructor() {
    super();
    this.root = this.attachShadow({ mode: "open" });
    this.root.innerHTML = Template.render();
  }

  connectedCallback(): void {
    this.rootNode = this.getRootNode();
    this.rootNode.addEventListener("reset", this.handleReset);
    this.addEventListener("invalid", this.handleInvalid, true);
    this.addEventListener("change", this.handleChange);
    this.sync();
  }

  disconnectedCallback(): void {
    this.rootNode?.removeEventListener("reset", this.handleReset);
    this.removeEventListener("invalid", this.handleInvalid, true);
    this.removeEventListener("change", this.handleChange);
  }

  attributeChangedCallback(
    _name: string,
    oldValue: string | null,
    newValue: string | null,
  ): void {
    if (oldValue !== newValue) {
      this.sync();
    }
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

  get errorMessage(): string {
    return this.getAttribute("error-message") || "";
  }

  set errorMessage(value: string) {
    setStringAttribute(this, "error-message", value);
  }

  private get state(): FieldsetState {
    return {
      label: this.label,
      hint: this.hint,
      errorMessage: this.errorMessage || this.radioMessage,
    };
  }

  /** The browser's message for radios nobody chose from. */
  private get radioMessage(): string {
    const radio = [...this.reportedRadios].find(
      ({ validity }) => !validity.valid && !validity.customError,
    );

    return radio?.validationMessage ?? "";
  }

  private sync(): void {
    Template.update(this.root, this.state);
  }

  private readonly handleInvalid = ({ target }: Event): void => {
    if (target instanceof HTMLInputElement && target.type === "radio") {
      this.reportedRadios.add(target);
      this.sync();
    }
  };

  private readonly handleChange = (): void => {
    this.sync();
  };

  private readonly handleReset = ({ target }: Event): void => {
    if (target instanceof Node && target.contains(this)) {
      this.reportedRadios.clear();
      this.sync();
    }
  };
}

if (!customElements.get("hds-fieldset")) {
  customElements.define("hds-fieldset", HdsFieldset);
}

declare global {
  interface HTMLElementTagNameMap {
    "hds-fieldset": HdsFieldset;
  }
}
