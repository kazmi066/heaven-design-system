import { find } from "../shared/field.js";
import { PAGINATION_LABEL } from "./pagination.constants.js";
import type {
  PageItem,
  PaginationState,
  PaginationTemplateArgs,
} from "./pagination.types.js";

export const pageItems = (current: number, total: number): PageItem[] => {
  const pages = [...new Set([1, current - 1, current, current + 1, total])]
    .filter((page) => page >= 1 && page <= total)
    .sort((a, b) => a - b);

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

export const css = (): string => `
  <style>
    :host {
      container-type: inline-size;
      display: block;
      width: 100%;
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
    .hds-pagination__gap {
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
      text-decoration: none;
      transition-property: background-color, border-color, color, scale;
      transition-duration: var(--hds-duration-normal);
      transition-timing-function: var(--hds-ease-out);

      &:active {
        scale: 0.95;
      }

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
      border-top: 1.5px solid currentColor;
      border-right: 1.5px solid currentColor;
      rotate: 45deg;
      transition: translate var(--hds-duration-normal) var(--hds-ease-out);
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

    .hds-pagination__gap {
      color: var(--hds-color-text-weak);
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

    @media (hover: hover) and (prefers-reduced-motion: no-preference) {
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

    @container (inline-size < 28rem) {
      .hds-pagination__item:not(:has([aria-current="page"], [rel])),
      .hds-pagination__item:has(.hds-pagination__gap) {
        display: none;
      }
    }

    @media (prefers-reduced-motion: reduce) {
      .hds-pagination__link,
      .hds-pagination__chevron {
        transition-duration: var(--hds-duration-instant);
      }

      .hds-pagination__link:active {
        scale: none;
      }
    }

    @media (forced-colors: active) {
      .hds-pagination__link[aria-current="page"] {
        forced-color-adjust: none;
        border-color: Highlight;
        background: Highlight;
        color: HighlightText;
      }
    }
  </style>
`;

export const html = ({
  label = PAGINATION_LABEL,
}: PaginationTemplateArgs = {}): string => `
  <nav class="hds-pagination" aria-label="${label}">
    <ul class="hds-pagination__items"></ul>
  </nav>
`;

const pageHref = (href: string, page: number): string =>
  href.replaceAll("{page}", String(page));

const step = (rel: "prev" | "next", href: string, label: string): string => `
  <li class="hds-pagination__item">
    <a class="hds-pagination__link hds-pagination__link--step" href="${href}" rel="${rel}">
      ${rel === "next" ? label : ""}
      <span class="hds-pagination__chevron" aria-hidden="true"></span>
      ${rel === "prev" ? label : ""}
    </a>
  </li>
`;

const Template = {
  render(args: PaginationTemplateArgs = {}): string {
    return `
      ${css()}
      ${html(args)}
    `;
  },

  update(root: ShadowRoot, state: PaginationState): void {
    const nav = find<HTMLElement>(root, ".hds-pagination");
    const list = find<HTMLUListElement>(root, ".hds-pagination__items");
    const { current, total, href } = state;

    nav.setAttribute("aria-label", state.label);
    nav.hidden = total < 2;

    const pages = pageItems(current, total).map((item) =>
      item.kind === "gap"
        ? `<li class="hds-pagination__item"><span class="hds-pagination__gap">…</span></li>`
        : `
          <li class="hds-pagination__item">
            <a
              class="hds-pagination__link"
              href="${pageHref(href, item.page)}"
              aria-label="${state.pageLabel} ${item.page}"
              ${item.page === current ? 'aria-current="page"' : ""}
            >${item.page}</a>
          </li>
        `,
    );

    list.innerHTML = [
      current > 1
        ? step("prev", pageHref(href, current - 1), state.previousLabel)
        : "",
      ...pages,
      current < total
        ? step("next", pageHref(href, current + 1), state.nextLabel)
        : "",
    ].join("");
  },
};

export default Template;
