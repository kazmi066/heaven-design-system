import { adoptStyles } from "../shared/styles.js";
import { cssText } from "./dropdown-menu.template.js";

const hasFocusgroup = Object.hasOwn(HTMLElement.prototype, "focusGroup");

const hasInvokerCommands = Object.hasOwn(
  HTMLButtonElement.prototype,
  "commandForElement",
);

let instances = 0;

export class HdsDropdownMenu extends HTMLElement {
  private readonly uid = `hds-dropdown-menu-${++instances}`;
  private readonly observer = new MutationObserver(() => {
    this.sync();
  });
  private enterOnOpen = false;

  connectedCallback(): void {
    adoptStyles(this, "hds-dropdown-menu-styles", cssText());

    // Toggle events do not bubble, and items must close the menu before their
    // own click listeners run, so these listen in the capture phase.
    this.addEventListener("click", this.handleClick, true);
    this.addEventListener("beforetoggle", this.handleBeforeToggle, true);
    this.addEventListener("toggle", this.handleToggle, true);
    this.addEventListener("command", this.handleCommand, true);
    this.addEventListener("keydown", this.handleKeydown);
    this.observer.observe(this, { childList: true });
    this.sync();
  }

  disconnectedCallback(): void {
    this.removeEventListener("click", this.handleClick, true);
    this.removeEventListener("beforetoggle", this.handleBeforeToggle, true);
    this.removeEventListener("toggle", this.handleToggle, true);
    this.removeEventListener("command", this.handleCommand, true);
    this.removeEventListener("keydown", this.handleKeydown);
    this.observer.disconnect();
  }

  get open(): boolean {
    return Boolean(this.popup?.matches(":popover-open"));
  }

  private get popup(): HTMLElement | null {
    return this.querySelector<HTMLElement>(":scope > [popover]");
  }

  private get trigger(): HTMLElement | null {
    return this.querySelector<HTMLElement>(":scope > :first-child");
  }

  private get items(): HTMLElement[] {
    return Array.from(
      this.popup?.querySelectorAll<HTMLElement>("a[href], button") ?? [],
    );
  }

  private get enabledItems(): HTMLElement[] {
    return this.items.filter((item) => !item.matches(":disabled"));
  }

  private sync(): void {
    const { popup, trigger } = this;
    const list = popup?.firstElementChild;

    if (!popup || !trigger || !list || trigger === popup) {
      return;
    }

    popup.id ||= `${this.uid}-popup`;
    trigger.id ||= `${this.uid}-trigger`;
    trigger.setAttribute("aria-haspopup", "menu");
    trigger.setAttribute("aria-expanded", String(this.open));
    trigger.setAttribute("command", "toggle-popover");
    trigger.setAttribute("commandfor", popup.id);
    list.setAttribute("aria-labelledby", trigger.id);

    // A focusgroup infers these roles, but only where it is supported, and
    // audit tools do not see them.
    list.role = "menu";
    this.syncItems();

    // The focusgroup sits inside the popover because Chromium ignores its
    // arrow keys on the popover element.
    if (hasFocusgroup) {
      list.setAttribute("focusgroup", "menu nomemory");
    }
  }

  private syncItems(): void {
    this.items.forEach((item) => {
      item.role = "menuitem";
    });
  }

  private readonly handleClick = (event: MouseEvent): void => {
    const target = event.target instanceof Element ? event.target : null;

    if (target && this.trigger?.contains(target)) {
      // Keyboards and screen readers click without a pointer.
      this.enterOnOpen = event.detail === 0;
    } else if (this.items.some((item) => item.contains(target))) {
      this.popup?.hidePopover();
    }
  };

  private readonly handleCommand = (event: CommandEvent): void => {
    if (!hasInvokerCommands && event.target === this.popup) {
      this.popup?.togglePopover();
    }
  };

  private readonly handleBeforeToggle = (event: ToggleEvent): void => {
    const { popup, trigger } = this;

    if (!popup || event.target !== popup) {
      return;
    }

    const closing = event.newState === "closed";

    if (closing && popup.matches(":focus-within")) {
      trigger?.focus();
    }

    // Keeps focus and clicks out of the menu while it fades away.
    popup.inert = closing;

    // Items may have been added since the menu last opened.
    this.syncItems();
  };

  private readonly handleToggle = (event: ToggleEvent): void => {
    if (event.target !== this.popup) {
      return;
    }

    const { open, trigger } = this;
    trigger?.setAttribute("aria-expanded", String(open));

    if (open) {
      (this.enterOnOpen ? this.enabledItems[0] : trigger)?.focus();
    }

    this.enterOnOpen = false;
  };

  private readonly handleKeydown = (event: KeyboardEvent): void => {
    const { open, popup, trigger } = this;
    const target = event.target instanceof Element ? event.target : null;

    if (!popup || !trigger || !target) {
      return;
    }

    // Focus returns to the trigger first, so Tab carries on from there.
    if (event.key === "Tab" && open) {
      popup.hidePopover();
      return;
    }

    if (trigger.contains(target)) {
      if (event.key === "ArrowDown" && !trigger.hasAttribute("loading")) {
        event.preventDefault();

        if (open) {
          this.enabledItems[0]?.focus();
        } else {
          this.enterOnOpen = true;
          popup.showPopover({ source: trigger });
        }
      }
      return;
    }

    if (!hasFocusgroup) {
      this.moveFocus(event, target);
    }
  };

  private moveFocus(event: KeyboardEvent, target: Element): void {
    const { enabledItems } = this;
    const index = enabledItems.findIndex((item) => item === target);
    const targets: Record<string, number> = {
      ArrowDown: (index + 1) % enabledItems.length,
      ArrowUp: index - 1,
      Home: 0,
      End: -1,
    };
    const next = targets[event.key];

    if (index === -1 || next === undefined) {
      return;
    }

    event.preventDefault();
    enabledItems.at(next)?.focus();
  }
}

if (!customElements.get("hds-dropdown-menu")) {
  customElements.define("hds-dropdown-menu", HdsDropdownMenu);
}

declare global {
  interface HTMLElementTagNameMap {
    "hds-dropdown-menu": HdsDropdownMenu;
  }

  interface HTMLElementEventMap {
    command: CommandEvent;
  }
}
