import { find } from "../shared/field.js";
import type { PageItem, PaginationState } from "./pagination.types.js";

export const pageItems = (current: number, total: number): PageItem[] => {
  const pages = [...new Set([1, current - 1, current, current + 1, total])]
    .filter((page) => page >= 1 && page <= total)
    .toSorted((a, b) => a - b);

  return pages.flatMap((page, index): PageItem[] => {
    const gap = index === 0 ? 1 : page - pages[index - 1];

    if (gap === 2) {
      return [
        { kind: "page", page: page - 1 },
        { kind: "page", page },
      ];
    }

    return gap > 2
      ? [{ kind: "gap" }, { kind: "page", page }]
      : [{ kind: "page", page }];
  });
};

const safeHref = (template: string, page: number): string => {
  const url = template.replaceAll("{page}", String(page)).trim();

  if (!url) {
    return `?page=${page}`;
  }

  try {
    const { protocol } = new URL(url, "https://example.invalid");
    if (protocol !== "http:" && protocol !== "https:") {
      return `#page-${page}`;
    }
  } catch {
    return `#page-${page}`;
  }

  return url;
};

export const css = (): string => `
  <style>
    :host {
      container-type: inline-size;
      display: block;
      inline-size: 100%;
    }

    :host([hidden]) {
      display: none;
    }

    .hds-pagination {
      font-family: var(--hds-font-family);
      font-size: var(--hds-font-size-sm);
      line-height: var(--hds-line-height-tight);
    }

    .hds-pagination__items {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: var(--hds-space-2xs);
      margin: 0;
      padding: 0;
      list-style: none;
    }

    .hds-pagination__link,
    .hds-pagination__gap,
    .hds-pagination__summary {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: var(--hds-space-2xs);
      box-sizing: border-box;
      min-inline-size: 2.75rem;
      min-block-size: 2.75rem;
      padding-inline: var(--hds-space-xs);
    }

    .hds-pagination__link {
      border: 1px var(--hds-border-style-solid) transparent;
      border-radius: var(--hds-radius-full);
      color: var(--hds-color-text);
      font-weight: var(--hds-font-weight-semibold);
      font-variant-numeric: tabular-nums;
      text-decoration: none;

      &:focus-visible {
        outline: 2px solid var(--hds-color-focus);
        outline-offset: 2px;
      }

      &[aria-current="page"] {
        background: var(--hds-color-accent-strong);
        color: var(--hds-color-text-on-strong);
      }
    }

    .hds-pagination__link--step {
      border-color: var(--hds-color-border-strong);
      padding-inline: var(--hds-space-sm);
      background: var(--hds-color-surface);
      box-shadow: var(--hds-shadow-sm);
    }

    .hds-pagination__chevron {
      inline-size: 0.4rem;
      block-size: 0.4rem;
      border-block-start: 1.5px var(--hds-border-style-solid) currentColor;
      border-inline-end: 1.5px var(--hds-border-style-solid) currentColor;
      rotate: 45deg;
    }

    [rel="prev"] .hds-pagination__chevron {
      rotate: -135deg;
    }

    :host(:dir(rtl)) .hds-pagination__chevron {
      rotate: -135deg;
    }

    :host(:dir(rtl)) [rel="prev"] .hds-pagination__chevron {
      rotate: 45deg;
    }

    .hds-pagination__gap,
    .hds-pagination__summary {
      color: var(--hds-color-text-weak);
      font-variant-numeric: tabular-nums;
    }

    .hds-pagination__item--summary {
      display: none;
    }

    @media (hover: hover) {
      .hds-pagination__link:hover:not([aria-current="page"]) {
        background: var(--hds-color-surface-hover);
      }

      .hds-pagination__link[aria-current="page"]:hover {
        background: color-mix(
          in oklab,
          var(--hds-color-accent-strong) 86%,
          black
        );
      }
    }

    @media (prefers-reduced-motion: no-preference) {
      .hds-pagination__link {
        transition-property: background-color, border-color, color, scale;
        transition-duration: var(--hds-duration-normal);
        transition-timing-function: var(--hds-ease-out);

        &:active {
          scale: 0.95;
        }
      }

      .hds-pagination__chevron {
        transition: translate var(--hds-duration-normal) var(--hds-ease-out);
      }

      @media (hover: hover) {
        [rel="next"]:hover .hds-pagination__chevron {
          translate: 2px 0;
        }

        [rel="prev"]:hover .hds-pagination__chevron {
          translate: -2px 0;
        }

        :host(:dir(rtl)) [rel="next"]:hover .hds-pagination__chevron {
          translate: -2px 0;
        }

        :host(:dir(rtl)) [rel="prev"]:hover .hds-pagination__chevron {
          translate: 2px 0;
        }
      }
    }

    @container (inline-size < 28rem) {
      .hds-pagination__item:not(:has([rel])),
      .hds-pagination__item:has(.hds-pagination__gap) {
        display: none;
      }

      .hds-pagination__item--summary {
        display: list-item;
      }
    }

    @media (forced-colors: active) {
      .hds-pagination__link:not([aria-current="page"]) {
        text-decoration: underline;
        border-color: LinkText;
      }

      .hds-pagination__link[aria-current="page"] {
        forced-color-adjust: none;
        border-color: Highlight;
        background: Highlight;
        color: HighlightText;
      }
    }
  </style>
`;

export const html = (): string => `
  <nav class="hds-pagination">
    <ul class="hds-pagination__items"></ul>
  </nav>
`;

const createStepItem = (
  rel: "prev" | "next",
  page: number,
  href: string,
  label: string,
): HTMLLIElement => {
  const item = document.createElement("li");
  item.className = "hds-pagination__item";

  const link = document.createElement("a");
  link.className = "hds-pagination__link hds-pagination__link--step";
  link.href = href;
  link.rel = rel;
  link.dataset.page = String(page);

  const chevron = document.createElement("span");
  chevron.className = "hds-pagination__chevron";
  chevron.setAttribute("aria-hidden", "true");

  if (rel === "prev") {
    link.append(chevron, document.createTextNode(label));
  } else {
    link.append(document.createTextNode(label), chevron);
  }

  item.append(link);
  return item;
};

const Template = {
  render(): string {
    return `
      ${css()}
      ${html()}
    `;
  },

  update(root: ShadowRoot, state: PaginationState): void {
    const nav = find<HTMLElement>(root, ".hds-pagination");
    const list = find<HTMLUListElement>(root, ".hds-pagination__items");
    const { current, total, href } = state;

    nav.setAttribute("aria-label", state.label);
    nav.hidden = total < 2;

    if (total < 2) {
      list.replaceChildren();
      return;
    }

    const items: HTMLLIElement[] = [];

    if (current > 1) {
      items.push(
        createStepItem(
          "prev",
          current - 1,
          safeHref(href, current - 1),
          state.previousLabel,
        ),
      );
    }

    const summaryItem = document.createElement("li");
    summaryItem.className =
      "hds-pagination__item hds-pagination__item--summary";
    const summaryText = document.createElement("span");
    summaryText.className = "hds-pagination__summary";
    summaryText.setAttribute("aria-current", "page");
    summaryText.textContent = `${state.pageLabel} ${current} ${state.ofLabel} ${total}`;
    summaryItem.append(summaryText);
    items.push(summaryItem);

    for (const entry of pageItems(current, total)) {
      const li = document.createElement("li");
      li.className = "hds-pagination__item";

      if (entry.kind === "gap") {
        li.setAttribute("aria-hidden", "true");
        const gap = document.createElement("span");
        gap.className = "hds-pagination__gap";
        gap.textContent = "…";
        li.append(gap);
      } else {
        const link = document.createElement("a");
        link.className = "hds-pagination__link";
        link.href = safeHref(href, entry.page);
        link.dataset.page = String(entry.page);
        link.setAttribute("aria-label", `${state.pageLabel} ${entry.page}`);
        if (entry.page === current) {
          link.setAttribute("aria-current", "page");
        }
        link.textContent = String(entry.page);
        li.append(link);
      }

      items.push(li);
    }

    if (current < total) {
      items.push(
        createStepItem(
          "next",
          current + 1,
          safeHref(href, current + 1),
          state.nextLabel,
        ),
      );
    }

    list.replaceChildren(...items);
  },
};

export default Template;
