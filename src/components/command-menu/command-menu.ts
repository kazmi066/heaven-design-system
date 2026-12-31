import { HdsDialog } from "../dialog/dialog.js";
import type { DialogClosedBy } from "../dialog/dialog.types.js";
import { find, setStringAttribute } from "../shared/field.js";
import { EMPTY_LABEL, RESULTS_LABEL } from "../shared/filter.constants.js";
import { countMessage, matches, normalize } from "../shared/filter.js";
import { adoptStyles } from "../shared/styles.js";
import { cssText, html, shadowCssText } from "./command-menu.template.js";

/** A dialog with a search field that filters the links and buttons inside. */
export class HdsCommandMenu extends HdsDialog {
  private readonly input: HTMLInputElement;
  private readonly empty: HTMLElement;
  private readonly status: HTMLElement;
  private readonly observer = new MutationObserver(() => {
    this.syncItems();
  });
  private active: HTMLElement | null = null;

  constructor() {
    super();

    const parts = document.createElement("template");
    parts.innerHTML = html();
    this.input = find<HTMLInputElement>(parts.content, "input");
    this.empty = find<HTMLElement>(parts.content, "p");
    this.status = find<HTMLElement>(parts.content, "span");

    const list = find<HTMLElement>(parts.content, "#list");
    const body = find<HTMLElement>(this.root, ".hds-dialog__body");
    const style = document.createElement("style");
    style.textContent = shadowCssText();

    list.append(...body.childNodes);
    body.append(list, this.empty, this.status);
    find(this.root, ".hds-dialog__close").before(this.input);
    this.root.append(style);
  }

  override connectedCallback(): void {
    super.connectedCallback();
    adoptStyles(this, "hds-command-menu-styles", cssText());
    this.input.addEventListener("input", this.handleInput);
    this.input.addEventListener("keydown", this.handleKeydown);
    this.addEventListener("click", this.handleItemClick, true);
    document.addEventListener("keydown", this.handleShortcut);
    this.observer.observe(this, { childList: true, subtree: true });
    this.syncItems();
  }

  override disconnectedCallback(): void {
    super.disconnectedCallback();
    this.input.removeEventListener("input", this.handleInput);
    this.input.removeEventListener("keydown", this.handleKeydown);
    this.removeEventListener("click", this.handleItemClick, true);
    document.removeEventListener("keydown", this.handleShortcut);
    this.observer.disconnect();
  }

  override get closedBy(): DialogClosedBy {
    return super.closedBy || "any";
  }

  override set closedBy(value: DialogClosedBy) {
    super.closedBy = value;
  }

  get shortcut(): string {
    return this.getAttribute("shortcut") || "";
  }

  set shortcut(value: string) {
    setStringAttribute(this, "shortcut", value);
  }

  override showModal(): void {
    this.input.value = "";
    this.input.placeholder = this.getAttribute("placeholder") || "";
    super.showModal();
    this.filter();
    this.input.focus();
  }

  private get items(): HTMLElement[] {
    return Array.from(this.querySelectorAll<HTMLElement>("a[href], button"));
  }

  private get choices(): HTMLElement[] {
    return this.items.filter(
      (item) => !item.hidden && !item.matches(":disabled"),
    );
  }

  private syncItems(): void {
    for (const item of this.items) {
      item.role = "option";
      item.tabIndex = -1;
      item.ariaSelected = String(item === this.active);
    }

    for (const group of this.querySelectorAll(":scope > [aria-label]")) {
      group.role = "group";
    }

    if (this.open) {
      this.filter();
    }
  }

  private filter(): void {
    const query = normalize(this.input.value);

    for (const item of this.items) {
      const words = `${item.textContent} ${item.dataset.keywords ?? ""}`;
      item.hidden = !matches(words, query);
    }

    for (const group of this.querySelectorAll<HTMLElement>('[role="group"]')) {
      group.hidden = !group.querySelector('[role="option"]:not([hidden])');
    }

    const count = this.items.filter((item) => !item.hidden).length;
    const emptyLabel = this.getAttribute("empty-label") || EMPTY_LABEL;
    this.empty.hidden = count > 0;
    this.empty.textContent = emptyLabel;
    this.status.textContent = !query
      ? ""
      : count
        ? countMessage(
            this.getAttribute("results-label") || RESULTS_LABEL,
            count,
          )
        : emptyLabel;
    this.activate(this.choices[0] ?? null);
  }

  private activate(item: HTMLElement | null): void {
    this.active = item;

    for (const other of this.items) {
      other.toggleAttribute("data-active", other === item);
      other.ariaSelected = String(other === item);
    }

    // The items are outside the shadow root, where an id cannot reach.
    this.input.ariaActiveDescendantElement = item;
    item?.scrollIntoView({ block: "nearest" });
  }

  private readonly handleInput = (): void => {
    this.filter();
  };

  private readonly handleKeydown = (event: KeyboardEvent): void => {
    if (event.isComposing) {
      return;
    }

    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault();
      const { choices } = this;
      const index = this.active ? choices.indexOf(this.active) : -1;
      const next = event.key === "ArrowDown" ? index + 1 : index - 1;
      this.activate(choices.at(next % choices.length) ?? null);
    } else if (event.key === "Enter") {
      event.preventDefault();
      this.active?.click();
    }
  };

  // Closes first, so an item can move focus or open something of its own.
  private readonly handleItemClick = (event: Event): void => {
    const target = event.target instanceof Element ? event.target : null;

    if (target?.closest('[role="option"]:not(:disabled)')) {
      this.close();
    }
  };

  private readonly handleShortcut = (event: KeyboardEvent): void => {
    const { shortcut } = this;

    if (
      !shortcut ||
      event.defaultPrevented ||
      event.altKey ||
      event.shiftKey ||
      event.metaKey === event.ctrlKey ||
      event.key.toLowerCase() !== shortcut.toLowerCase()
    ) {
      return;
    }

    event.preventDefault();

    if (this.open) {
      this.close();
    } else {
      this.showModal();
    }
  };
}

if (!customElements.get("hds-command-menu")) {
  customElements.define("hds-command-menu", HdsCommandMenu);
}

declare global {
  interface HTMLElementTagNameMap {
    "hds-command-menu": HdsCommandMenu;
  }
}
