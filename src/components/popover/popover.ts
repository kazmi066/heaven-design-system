import { adoptStyles } from "../shared/styles.js";
import { cssText } from "./popover.template.js";

const hasInvokerCommands = Object.hasOwn(
  HTMLButtonElement.prototype,
  "commandForElement",
);

let instances = 0;

export class HdsPopover extends HTMLElement {
  private readonly uid = `hds-popover-${++instances}`;
  private readonly observer = new MutationObserver(() => {
    this.sync();
  });

  connectedCallback(): void {
    adoptStyles(this, "hds-popover-styles", cssText());

    // These events do not bubble, so they are caught on the way down.
    this.addEventListener("beforetoggle", this.handleBeforeToggle, true);
    this.addEventListener("toggle", this.handleToggle, true);
    this.addEventListener("command", this.handleCommand, true);
    this.observer.observe(this, { childList: true });
    this.sync();
  }

  disconnectedCallback(): void {
    this.removeEventListener("beforetoggle", this.handleBeforeToggle, true);
    this.removeEventListener("toggle", this.handleToggle, true);
    this.removeEventListener("command", this.handleCommand, true);
    this.observer.disconnect();
  }

  get open(): boolean {
    return Boolean(this.panel?.matches(":popover-open"));
  }

  private get panel(): HTMLElement | null {
    return this.querySelector<HTMLElement>(":scope > [popover]");
  }

  private get trigger(): HTMLElement | null {
    return this.querySelector<HTMLElement>(":scope > :first-child");
  }

  private sync(): void {
    const { panel, trigger } = this;

    if (!panel || !trigger || trigger === panel) {
      return;
    }

    panel.id ||= `${this.uid}-panel`;
    trigger.id ||= `${this.uid}-trigger`;
    trigger.setAttribute("command", "toggle-popover");
    trigger.setAttribute("commandfor", panel.id);
    trigger.setAttribute("aria-expanded", String(this.open));

    panel.role ??= "group";
    if (!panel.matches("[aria-label], [aria-labelledby]")) {
      panel.setAttribute("aria-labelledby", trigger.id);
    }
  }

  // Safari does not focus a button on click, so the browser has nothing to
  // return focus to when the panel was opened with a mouse.
  private readonly handleBeforeToggle = (event: ToggleEvent): void => {
    const { panel, trigger } = this;

    if (
      event.target === panel &&
      event.newState === "closed" &&
      panel?.matches(":focus-within")
    ) {
      trigger?.focus();
    }
  };

  private readonly handleToggle = (event: Event): void => {
    if (event.target === this.panel) {
      this.trigger?.setAttribute("aria-expanded", String(this.open));
    }
  };

  private readonly handleCommand = (event: Event): void => {
    const { panel } = this;

    if (hasInvokerCommands || !panel || event.target !== panel) {
      return;
    }

    const { command } = event as CommandEvent;

    if (command === "toggle-popover") {
      panel.togglePopover();
    } else if (command === "hide-popover") {
      panel.hidePopover();
    }
  };
}

if (!customElements.get("hds-popover")) {
  customElements.define("hds-popover", HdsPopover);
}

declare global {
  interface HTMLElementTagNameMap {
    "hds-popover": HdsPopover;
  }
}
