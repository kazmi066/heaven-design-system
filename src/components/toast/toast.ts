import "../alert/alert.js";
import type { HdsAlert } from "../alert/alert.js";
import "../button/button.js";
import { find, setStringAttribute } from "../shared/field.js";
import { TOAST_MIN_DURATION, TOAST_VARIANTS } from "./toast.constants.js";
import Template from "./toast.template.js";
import type { ToastOptions, ToastVariant } from "./toast.types.js";

const MODALS = "hds-dialog, hds-drawer, hds-command-menu, dialog:modal";

const hasOpenModal = (): boolean =>
  Array.from(
    document.querySelectorAll<HTMLElement & { open: boolean }>(MODALS),
  ).some(({ open }) => open);

export class HdsToast extends HTMLElement {
  static observedAttributes = ["label"];

  private readonly root = this.attachShadow({ mode: "open" });
  private readonly region: HTMLElement;
  private readonly status: HTMLElement;
  private waiting: [string, ToastOptions][] = [];
  private returnTo: HTMLElement | null = null;
  private announcement = 0;

  constructor() {
    super();
    this.root.innerHTML = Template.render();
    this.region = find<HTMLElement>(this.root, "[data-region]");
    this.status = find<HTMLElement>(this.root, "[data-status]");
  }

  connectedCallback(): void {
    this.region.ariaLabel = this.label;
    this.addEventListener("command", this.handleCommand);
    this.addEventListener("focusin", this.handleFocus);
    this.region.addEventListener("hds-alert-dismiss", this.handleDismiss);
    // Dialogs do not bubble their close event.
    document.addEventListener("close", this.handleModalClose, true);
  }

  disconnectedCallback(): void {
    this.removeEventListener("command", this.handleCommand);
    this.removeEventListener("focusin", this.handleFocus);
    this.region.removeEventListener("hds-alert-dismiss", this.handleDismiss);
    document.removeEventListener("close", this.handleModalClose, true);
    this.region.replaceChildren();
    this.waiting = [];
  }

  attributeChangedCallback(): void {
    this.region.ariaLabel = this.label;
  }

  get label(): string {
    return this.getAttribute("label") || "Notifications";
  }

  set label(value: string) {
    setStringAttribute(this, "label", value);
  }

  show(message: string, options: ToastOptions = {}): void {
    // The page behind a modal is inert, so nobody could read or close it.
    if (hasOpenModal()) {
      this.waiting.push([message, options]);
      return;
    }

    const { variant = "info", duration, action } = options;
    const item = document.createElement("hds-alert");
    const text = document.createElement("p");
    item.className = "hds-toast__item";
    item.setAttribute("variant", variant);
    item.closeLabel = this.getAttribute("close-label") || "Dismiss";
    item.dismissible = true;
    text.className = "hds-toast__text";
    text.textContent = message;
    item.append(text);

    if (action) {
      const button = document.createElement("hds-button");
      button.className = "hds-toast__action";
      button.setAttribute("size", "s");
      button.setAttribute("variant", "secondary");
      button.textContent = action.label;
      button.addEventListener("click", () => {
        this.dismiss(item);
        action.onClick();
      });
      item.append(button);
    }

    this.region.append(item);

    if (!this.region.matches(":popover-open")) {
      this.region.showPopover();
    }

    this.announce(message, Boolean(action));

    if (duration && !action) {
      this.closeAfter(item, Math.max(duration, TOAST_MIN_DURATION));
    }
  }

  // Cleared first, or the same message twice in a row would only be read once.
  private announce(message: string, hasAction: boolean): void {
    const actions = this.getAttribute("actions-label") || "Actions available";
    this.status.textContent = "";
    clearTimeout(this.announcement);
    this.announcement = window.setTimeout(() => {
      this.status.textContent = hasAction ? `${message} ${actions}` : message;
    }, 100);
  }

  private closeAfter(item: HdsAlert, delay: number): void {
    window.setTimeout(() => {
      if (!item.isConnected) {
        return;
      }

      const inUse =
        document.hidden || this.region.matches(":hover, :focus-within");

      if (inUse) {
        this.closeAfter(item, 1000);
      } else {
        this.dismiss(item);
      }
    }, delay);
  }

  private dismiss(item: Element): void {
    if (item.hasAttribute("data-leaving")) {
      return;
    }

    const hadFocus = item.matches(":focus-within");
    item.toggleAttribute("data-leaving", true);

    if (hadFocus) {
      const next = this.region.querySelector(
        "hds-alert:not([data-leaving])",
      )?.shadowRoot;
      const close = next?.querySelector<HTMLElement>("[data-close]");
      (close ?? this.returnTo)?.focus();
    }

    const leaving = item.getAnimations().map(({ finished }) => finished);
    void Promise.allSettled(leaving).then(() => {
      item.remove();

      if (!this.region.childElementCount && this.region.isConnected) {
        this.region.hidePopover();
        this.status.textContent = "";
      }
    });
  }

  private readonly handleDismiss = (event: Event): void => {
    event.preventDefault();

    if (event.target instanceof Element) {
      this.dismiss(event.target);
    }
  };

  private readonly handleFocus = (event: FocusEvent): void => {
    if (event.relatedTarget instanceof HTMLElement) {
      this.returnTo = event.relatedTarget;
    }
  };

  private readonly handleModalClose = (): void => {
    if (this.waiting.length && !hasOpenModal()) {
      for (const [message, options] of this.waiting.splice(0)) {
        this.show(message, options);
      }
    }
  };

  private readonly handleCommand = (event: Event): void => {
    const { command, source } = event as CommandEvent;
    const variant = command.replace(/^--show-?/, "") || "info";

    if (
      command.startsWith("--show") &&
      TOAST_VARIANTS.includes(variant as ToastVariant)
    ) {
      this.show(source?.getAttribute("value") || "", {
        variant: variant as ToastVariant,
      });
    }
  };
}

if (!customElements.get("hds-toast")) {
  customElements.define("hds-toast", HdsToast);
}

declare global {
  interface HTMLElementTagNameMap {
    "hds-toast": HdsToast;
  }
}
