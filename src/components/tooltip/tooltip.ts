import { setStringAttribute } from "../shared/field.js";
import { adoptStyles } from "../shared/styles.js";
import {
  TOOLTIP_CLOSE_DELAY,
  TOOLTIP_OPEN_DELAY,
  TOOLTIP_PLACEMENTS,
} from "./tooltip.constants.js";
import { cssText } from "./tooltip.template.js";
import type { TooltipPlacement } from "./tooltip.types.js";

let instances = 0;
let current: HdsTooltip | null = null;

const replaceCurrent = (tooltip: HdsTooltip): void => {
  current?.hide();
  current = tooltip;
};

const clean = (text: string | null | undefined): string =>
  (text ?? "").replace(/\s+/g, " ").trim();

export class HdsTooltip extends HTMLElement {
  static observedAttributes = ["text"];

  private readonly tip = document.createElement("div");
  private timer = 0;

  constructor() {
    super();
    this.tip.id = `hds-tooltip-${++instances}`;
    this.tip.className = "hds-tooltip__tip";
    this.tip.role = "tooltip";
    this.tip.setAttribute("popover", "hint");
  }

  connectedCallback(): void {
    adoptStyles(this, "hds-tooltip-styles", cssText());
    this.append(this.tip);
    this.addEventListener("pointerenter", this.handleEnter);
    this.addEventListener("pointerleave", this.handleLeave);
    this.addEventListener("pointerdown", this.handlePress);
    this.addEventListener("focusin", this.handleFocus);
    this.addEventListener("focusout", this.handleBlur);
    this.sync();

    // A custom element has no inner button to describe until it is defined.
    const name = this.trigger?.localName ?? "";
    if (name.includes("-") && !customElements.get(name)) {
      void customElements.whenDefined(name).then(() => {
        this.sync();
      });
    }
  }

  disconnectedCallback(): void {
    this.hide();
    this.removeEventListener("pointerenter", this.handleEnter);
    this.removeEventListener("pointerleave", this.handleLeave);
    this.removeEventListener("pointerdown", this.handlePress);
    this.removeEventListener("focusin", this.handleFocus);
    this.removeEventListener("focusout", this.handleBlur);
  }

  attributeChangedCallback(): void {
    this.sync();
  }

  get text(): string {
    return this.getAttribute("text") || "";
  }

  set text(value: string) {
    setStringAttribute(this, "text", value);
  }

  get placement(): TooltipPlacement {
    const placement = this.getAttribute("placement") as TooltipPlacement;
    return TOOLTIP_PLACEMENTS.includes(placement) ? placement : "top";
  }

  set placement(value: TooltipPlacement) {
    setStringAttribute(this, "placement", value);
  }

  get open(): boolean {
    return this.tip.matches(":popover-open");
  }

  show(): void {
    clearTimeout(this.timer);

    if (!this.isConnected || !this.text || this.open) {
      return;
    }

    replaceCurrent(this);
    this.sync();
    this.tip.showPopover();
    document.addEventListener("keydown", this.handleKeydown, true);
  }

  hide(): void {
    clearTimeout(this.timer);
    document.removeEventListener("keydown", this.handleKeydown, true);

    if (current === this) {
      current = null;
    }

    if (this.open) {
      this.tip.hidePopover();
    }
  }

  private get trigger(): Element | null {
    const { firstElementChild } = this;
    return firstElementChild === this.tip ? null : firstElementChild;
  }

  private sync(): void {
    this.tip.textContent = this.text;

    const { trigger } = this;
    const control = trigger?.shadowRoot?.querySelector("button") ?? trigger;

    if (!trigger || !control) {
      return;
    }

    // Repeating the name of the control would read it out twice.
    const name = clean(
      trigger.getAttribute("aria-label") ?? trigger.textContent,
    );
    const describes = Boolean(this.text) && name !== clean(this.text);

    if (control === trigger) {
      if (describes && !trigger.hasAttribute("aria-describedby")) {
        trigger.setAttribute("aria-describedby", this.tip.id);
      } else if (
        !describes &&
        trigger.getAttribute("aria-describedby") === this.tip.id
      ) {
        trigger.removeAttribute("aria-describedby");
      }
    } else {
      // An id cannot reach out of a shadow root, but an element reference can.
      control.ariaDescribedByElements = describes ? [this.tip] : null;
    }
  }

  private wait(callback: () => void, delay: number): void {
    clearTimeout(this.timer);
    this.timer = window.setTimeout(callback, delay);
  }

  private readonly handleEnter = (event: PointerEvent): void => {
    if (event.pointerType !== "touch") {
      // Moving along a row of controls should not mean waiting at each one.
      this.wait(() => this.show(), current ? 0 : TOOLTIP_OPEN_DELAY);
    }
  };

  private readonly handleLeave = (): void => {
    this.wait(() => this.hide(), TOOLTIP_CLOSE_DELAY);
  };

  private readonly handlePress = (event: Event): void => {
    if (event.target !== this.tip) {
      this.hide();
    }
  };

  private readonly handleFocus = (event: Event): void => {
    const [target] = event.composedPath();

    if (target instanceof Element && target.matches(":focus-visible")) {
      this.show();
    }
  };

  private readonly handleBlur = (): void => {
    this.hide();
  };

  // Stops here, so Escape does not also close a dialog around the tooltip.
  private readonly handleKeydown = (event: KeyboardEvent): void => {
    if (event.key === "Escape" && this.open) {
      event.preventDefault();
      event.stopPropagation();
      this.hide();
    }
  };
}

if (!customElements.get("hds-tooltip")) {
  customElements.define("hds-tooltip", HdsTooltip);
}

declare global {
  interface HTMLElementTagNameMap {
    "hds-tooltip": HdsTooltip;
  }
}
