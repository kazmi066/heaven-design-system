import { adoptStyles } from "../shared/styles.js";
import { cssText, propertyCssText } from "./tabs.template.js";
import { TABS_CHANGE_EVENT } from "./tabs.constants.js";
import type { TabsChangeDetail } from "./tabs.types.js";

const FOCUSABLE = [
  "a[href]",
  "button:not(:disabled)",
  'input:not(:disabled, [type="hidden"])',
  "select:not(:disabled)",
  "textarea:not(:disabled)",
  "summary",
  "audio[controls]",
  "video[controls]",
  "iframe",
  '[contenteditable]:not([contenteditable="false"])',
  '[tabindex]:not([tabindex="-1"])',
  "hds-button:not([disabled])",
  "hds-text-input:not([disabled])",
  "hds-textarea-input:not([disabled])",
  "hds-select-input:not([disabled])",
  "hds-checkbox-input:not([disabled])",
  "hds-radio-input:not([disabled])",
  "hds-switch-input:not([disabled])",
  "hds-range-input:not([disabled])",
  "hds-date-input:not([disabled])",
  "hds-combobox:not([disabled])",
  "hds-file-input:not([disabled])",
  "hds-number-input:not([disabled])",
  "hds-time-input:not([disabled])",
  "hds-pagination",
  "hds-breadcrumbs",
]
  .map((selector) => `${selector}:not([hidden], [inert])`)
  .join(", ");

const hasFocusgroup = Object.hasOwn(HTMLElement.prototype, "focusGroup");

let instances = 0;

export class HdsTabs extends HTMLElement {
  private readonly uid = `hds-tabs-${++instances}`;
  private readonly observer = new MutationObserver((records) => {
    this.handleMutations(records);
  });
  private revealed = false;

  connectedCallback(): void {
    adoptStyles(this, "hds-tabs-styles", cssText(), propertyCssText());

    this.addEventListener("click", this.handleClick);
    this.addEventListener("focusin", this.handleFocusin);
    this.addEventListener("keydown", this.handleKeydown);
    this.addEventListener("beforematch", this.handleBeforematch);
    this.observer.observe(this, {
      childList: true,
      subtree: true,
      attributes: true,
      attributeFilter: ["disabled"],
    });
    this.sync();
  }

  disconnectedCallback(): void {
    this.removeEventListener("click", this.handleClick);
    this.removeEventListener("focusin", this.handleFocusin);
    this.removeEventListener("keydown", this.handleKeydown);
    this.removeEventListener("beforematch", this.handleBeforematch);
    this.observer.disconnect();
  }

  get selectedIndex(): number {
    return this.tabs.indexOf(this.current as HTMLButtonElement);
  }

  set selectedIndex(index: number) {
    this.select(this.tabs[index]);
  }

  private get isManual(): boolean {
    return this.getAttribute("activation") === "manual";
  }

  private get tablist(): HTMLElement | null {
    return this.querySelector(':scope > [role="tablist"]');
  }

  private get tabs(): HTMLButtonElement[] {
    return Array.from(
      this.tablist?.querySelectorAll<HTMLButtonElement>(":scope > button") ??
        [],
    );
  }

  private get panels(): HTMLElement[] {
    return Array.from(
      this.querySelectorAll<HTMLElement>(':scope > [role="tabpanel"]'),
    );
  }

  private get current(): HTMLButtonElement | undefined {
    const { tabs } = this;

    return (
      tabs.find((tab) => tab.ariaSelected === "true" && !tab.disabled) ??
      tabs.find((tab) => !tab.disabled)
    );
  }

  private handleMutations(records: MutationRecord[]): void {
    const tablist = this.tablist;
    const structural = records.some(
      (record) =>
        record.target === this ||
        record.target === tablist ||
        (record.type === "attributes" &&
          record.target instanceof HTMLButtonElement &&
          record.target.parentElement === tablist),
    );

    if (structural) {
      this.sync();
      return;
    }

    const activeIndex = this.selectedIndex;
    const activePanel = activeIndex >= 0 ? this.panels[activeIndex] : undefined;
    if (activePanel) {
      this.syncPanelTabIndex(activePanel, true);
    }
  }

  private sync(): void {
    const { tablist, tabs, panels } = this;

    if (!tablist) {
      return;
    }

    if (!hasFocusgroup) {
      // Firefox gives a tablist that scrolls a Tab stop of its own.
      tablist.tabIndex = -1;
    } else if (!tablist.hasAttribute("focusgroup")) {
      tablist.setAttribute("focusgroup", "tablist nomemory");
    }

    tabs.forEach((tab, index) => {
      tab.type = "button";
      tab.role = "tab";
      tab.id ||= `${this.uid}-tab-${index + 1}`;

      const panel = panels[index];
      if (panel) {
        panel.id ||= `${this.uid}-panel-${index + 1}`;
        tab.setAttribute("aria-controls", panel.id);
        panel.setAttribute("aria-labelledby", tab.id);
      }
    });

    const { current } = this;
    this.render(current);

    if (current && !this.revealed) {
      this.revealed = true;
      this.reveal(current);
    }
  }

  // Scrolls only the tablist, never the page, so the selected tab sits clear
  // of the edge fades. Deltas are physical, so this works in RTL too.
  private reveal(tab: HTMLButtonElement): void {
    const { tablist } = this;

    if (!tablist) {
      return;
    }

    const list = tablist.getBoundingClientRect();
    const box = tab.getBoundingClientRect();
    const padding =
      parseFloat(getComputedStyle(tablist).scrollPaddingInlineStart) || 0;
    const start = list.left + padding;
    const end = list.right - padding;

    if (box.left < start) {
      tablist.scrollBy({ left: box.left - start });
    } else if (box.right > end) {
      tablist.scrollBy({ left: box.right - end });
    }
  }

  private syncPanelTabIndex(panel: HTMLElement, isSelected: boolean): void {
    const hasFocusable = Boolean(panel.querySelector(FOCUSABLE));

    if (isSelected && !hasFocusable) {
      panel.tabIndex = 0;
    } else {
      panel.removeAttribute("tabindex");
    }
  }

  private render(selected: HTMLButtonElement | undefined): void {
    const { panels } = this;

    this.tabs.forEach((tab, index) => {
      const isSelected = tab === selected;
      const panel = panels[index];

      tab.ariaSelected = String(isSelected);

      if (hasFocusgroup) {
        tab.toggleAttribute("focusgroupstart", isSelected);
      } else {
        tab.tabIndex = isSelected ? 0 : -1;
      }

      if (!panel) {
        return;
      }

      if (isSelected) {
        panel.removeAttribute("hidden");
      } else if (panel.getAttribute("hidden") !== "until-found") {
        panel.setAttribute("hidden", "until-found");
      }

      this.syncPanelTabIndex(panel, isSelected);
    });
  }

  private select(tab: HTMLButtonElement | undefined): void {
    if (!tab || tab.disabled || tab === this.current) {
      return;
    }

    this.render(tab);
    this.reveal(tab);

    const index = this.tabs.indexOf(tab);

    this.dispatchEvent(
      new CustomEvent<TabsChangeDetail>(TABS_CHANGE_EVENT, {
        bubbles: true,
        detail: { index, tab, panel: this.panels[index] ?? null },
      }),
    );
  }

  private ownTab(target: EventTarget | null): HTMLButtonElement | undefined {
    return this.tabs.find((tab) => tab === target);
  }

  private readonly handleClick = (event: Event): void => {
    const target = event.target instanceof Element ? event.target : null;
    this.select(this.ownTab(target?.closest("button") ?? null));
  };

  private readonly handleFocusin = (event: Event): void => {
    if (this.isManual) {
      return;
    }

    const target = event.target instanceof Element ? event.target : null;
    this.select(this.ownTab(target?.closest("button") ?? null));
  };

  private readonly handleKeydown = (event: KeyboardEvent): void => {
    const tab = this.ownTab(event.target);

    if (!tab) {
      return;
    }

    if (this.isManual && (event.key === "Enter" || event.key === " ")) {
      event.preventDefault();
      this.select(tab);
      return;
    }

    if (hasFocusgroup) {
      return;
    }

    const enabled = this.tabs.filter((item) => !item.disabled);
    const index = enabled.indexOf(tab);
    const step = this.tablist?.matches(":dir(rtl)") ? -1 : 1;
    const targets: Record<string, number> = {
      ArrowRight: index + step,
      ArrowLeft: index - step,
      Home: 0,
      End: enabled.length - 1,
    };
    const next = targets[event.key];

    if (next === undefined) {
      return;
    }

    event.preventDefault();
    enabled.at(next % enabled.length)?.focus();
  };

  private readonly handleBeforematch = (event: Event): void => {
    const target = event.target instanceof Element ? event.target : null;
    const panel = target?.closest<HTMLElement>('[role="tabpanel"]');
    const index = panel ? this.panels.indexOf(panel) : -1;

    if (index !== -1) {
      this.select(this.tabs[index]);
    }
  };
}

if (!customElements.get("hds-tabs")) {
  customElements.define("hds-tabs", HdsTabs);
}

declare global {
  interface HTMLElementTagNameMap {
    "hds-tabs": HdsTabs;
  }

  interface HTMLElementEventMap {
    "hds-tabs-change": CustomEvent<TabsChangeDetail>;
  }
}
