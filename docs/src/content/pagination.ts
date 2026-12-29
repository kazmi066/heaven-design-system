import {
  PAGINATION_HREF,
  PAGINATION_LABEL,
  PAGINATION_NEXT_LABEL,
  PAGINATION_OF_LABEL,
  PAGINATION_PAGE_LABEL,
  PAGINATION_PREVIOUS_LABEL,
} from "../../../src/components/pagination/pagination.constants";
import type { ComponentDoc } from "./types";

export const pagination: ComponentDoc = {
  slug: "pagination",
  title: "Pagination",
  tag: "hds-pagination",
  summary: "Moves people through a long list, one page at a time.",
  intro: [
    {
      type: "playground",
      id: "pagination-playground",
      title: "Pagination",
      tag: "hds-pagination",
      wide: true,
      controls: [
        {
          kind: "select",
          name: "current",
          label: "Current page",
          options: ["1", "3", "6", "12"],
          value: "3",
          always: true,
        },
        {
          kind: "select",
          name: "total",
          label: "Pages in total",
          options: ["3", "7", "12"],
          value: "12",
          always: true,
        },
        {
          kind: "text",
          name: "href",
          label: "Link",
          value: "#page-{page}",
          always: true,
        },
      ],
    },
  ],
  sections: [
    {
      id: "when-to-use",
      title: "When to use it",
      blocks: [
        {
          type: "compare",
          columns: [
            {
              tone: "do",
              title: "Use pagination for",
              items: [
                "search results and long lists",
                "lists people come back to, because each page has its own link",
              ],
            },
            {
              tone: "dont",
              title: "Use something else for",
              items: [
                "steps in a form: use buttons that say what comes next",
                "a list that fits on one page: show it all",
              ],
            },
          ],
        },
      ],
    },
    {
      id: "links",
      title: "Links",
      blocks: [
        {
          type: "text",
          text: "Every page is a real link. Set `href` to the address of a page and put `{page}` where the number goes. People can then bookmark a page, open it in a new tab, and use the back button.",
        },
        {
          type: "text",
          text: "To load a page without leaving, cancel the `hds-pagination-navigate` event, fetch the results, and set `current`. Update the address too.",
        },
      ],
    },
    {
      id: "small-screens",
      title: "Small screens",
      blocks: [
        {
          type: "text",
          text: "When there is not enough room, the page numbers give way to a short summary between Previous and Next.",
        },
        {
          type: "demo",
          id: "pagination-narrow",
          title: "Pagination in a narrow space",
          html: [
            '<div style="inline-size: 20rem">',
            '  <hds-pagination current="4" total="12" href="#page-{page}"></hds-pagination>',
            "</div>",
          ].join("\n"),
        },
      ],
    },
    {
      id: "accessibility",
      title: "Accessibility",
      blocks: [
        {
          type: "list",
          items: [
            "It is a `nav` with a name, so screen reader users can jump to it.",
            'The current page has `aria-current="page"` and a solid fill.',
            "Tab moves through the links and Enter follows one.",
          ],
        },
        { type: "heading", text: "What you need to do" },
        {
          type: "list",
          items: [
            "Say which page it is in the page title, such as “Results, page 3 of 12”.",
            "If you load results without leaving the page, move focus to the top of the new results.",
            "Set a different `label` on each when a page has two.",
          ],
        },
      ],
    },
    {
      id: "options",
      title: "Options",
      blocks: [
        {
          type: "table",
          caption: "Attributes",
          columns: ["Attribute", "Values", "Default", "What it does"],
          rows: [
            ["`current`", "A number", "`1`", "The page people are on."],
            ["`total`", "A number", "`1`", "How many pages there are."],
            [
              "`href`",
              "An address with `{page}` in it",
              `\`${PAGINATION_HREF}\``,
              "The link for each page.",
            ],
            [
              "`label`",
              "Text",
              `\`${PAGINATION_LABEL}\``,
              "Names the navigation for screen readers.",
            ],
            [
              "`previous-label`, `next-label`",
              "Text",
              `\`${PAGINATION_PREVIOUS_LABEL}\`, \`${PAGINATION_NEXT_LABEL}\``,
              "The text of the two outer links.",
            ],
            [
              "`page-label`, `of-label`",
              "Text",
              `\`${PAGINATION_PAGE_LABEL}\`, \`${PAGINATION_OF_LABEL}\``,
              "Words used in “Page 3 of 12”. Set them when you translate.",
            ],
          ],
        },
        {
          type: "text",
          text: "The `hds-pagination-navigate` event fires when someone follows a link. Its `detail` has `page` and `href`. Call `preventDefault()` to handle it yourself.",
        },
      ],
    },
  ],
};
