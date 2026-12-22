import type { Meta, StoryObj } from "@storybook/html";
import "./pagination.js";
import {
  PAGINATION_HREF,
  PAGINATION_LABEL,
  PAGINATION_NEXT_LABEL,
  PAGINATION_PAGE_LABEL,
  PAGINATION_PREVIOUS_LABEL,
} from "./pagination.constants.js";
import type { PaginationStoryArgs } from "./pagination.types.js";

const pagination = ({
  current = 1,
  total = 1,
  href = PAGINATION_HREF,
  label = PAGINATION_LABEL,
  previousLabel = PAGINATION_PREVIOUS_LABEL,
  nextLabel = PAGINATION_NEXT_LABEL,
  pageLabel = PAGINATION_PAGE_LABEL,
}: PaginationStoryArgs): string => `
  <hds-pagination
    current="${current}"
    total="${total}"
    href="${href}"
    label="${label}"
    previous-label="${previousLabel}"
    next-label="${nextLabel}"
    page-label="${pageLabel}"
  ></hds-pagination>
`;

const stack = (children: string): string =>
  `<div style="display: grid; gap: var(--hds-space-lg);">${children}</div>`;

const meta = {
  title: "Components/Pagination",
  component: "hds-pagination",
  parameters: {
    layout: "padded",
    docs: {
      description: {
        component:
          '`hds-pagination` renders page links for a long list, such as search results. Set `current` and `total`, and an `href` pattern where `{page}` becomes the page number. Every page is a real `<a href>` link so standard navigation and the back button work, and clicks also dispatch a cancelable `hds-pagination-navigate` event for client-side routers. It always shows the first, last, and current page with its neighbours, and hides decorative ellipses from assistive technology. In a narrow container below 28rem, it switches to Previous, a "Page X of Y" summary, and Next. With one page, nothing shows.',
      },
    },
  },
  argTypes: {
    current: {
      control: { type: "number", min: 1 },
      description: "Current page.",
    },
    total: {
      control: { type: "number", min: 1 },
      description: "Number of pages.",
    },
    href: {
      control: "text",
      description: "Link pattern. `{page}` is replaced by the page number.",
      table: { defaultValue: { summary: PAGINATION_HREF } },
    },
    label: {
      control: "text",
      description: "Accessible name of the navigation.",
      table: { defaultValue: { summary: PAGINATION_LABEL } },
    },
    previousLabel: {
      control: "text",
      table: { defaultValue: { summary: PAGINATION_PREVIOUS_LABEL } },
    },
    nextLabel: {
      control: "text",
      table: { defaultValue: { summary: PAGINATION_NEXT_LABEL } },
    },
    pageLabel: {
      control: "text",
      description: "Word before each number in its accessible name.",
      table: { defaultValue: { summary: PAGINATION_PAGE_LABEL } },
    },
  },
} satisfies Meta<PaginationStoryArgs>;

export default meta;
type Story = StoryObj<PaginationStoryArgs>;

export const Playground: Story = {
  args: {
    current: 5,
    total: 12,
    href: "#page-{page}",
    label: PAGINATION_LABEL,
    previousLabel: PAGINATION_PREVIOUS_LABEL,
    nextLabel: PAGINATION_NEXT_LABEL,
    pageLabel: PAGINATION_PAGE_LABEL,
  },
  render: pagination,
};

export const Positions: Story = {
  parameters: {
    docs: {
      description: {
        story:
          "Previous is left out on the first page and Next on the last. A gap of one page shows that page instead of an ellipsis.",
      },
    },
  },
  render: () =>
    stack(
      [1, 3, 6, 12]
        .map((current) =>
          pagination({ current, total: 12, href: "#page-{page}" }),
        )
        .join(""),
    ),
};

export const FewPages: Story = {
  name: "Few Pages",
  render: () =>
    stack(
      pagination({ current: 2, total: 3, href: "#page-{page}" }) +
        pagination({ current: 1, total: 5, href: "#page-{page}" }),
    ),
};

export const Narrow: Story = {
  parameters: {
    docs: {
      description: {
        story:
          'Below 28rem of space, only Previous, a "Page X of Y" summary, and Next stay visible.',
      },
    },
  },
  render: () =>
    `<div style="max-inline-size: 20rem;">${pagination({ current: 6, total: 12, href: "#page-{page}" })}</div>`,
};

export const Translated: Story = {
  parameters: {
    docs: {
      description: {
        story: "Every label can be translated, here in Welsh.",
      },
    },
  },
  render: () => `
    <div lang="cy">
      ${pagination({
        current: 4,
        total: 9,
        href: "#tudalen-{page}",
        label: "Tudalennu",
        previousLabel: "Blaenorol",
        nextLabel: "Nesaf",
        pageLabel: "Tudalen",
      })}
    </div>
  `,
};

export const RightToLeft: Story = {
  name: "Right To Left",
  parameters: {
    docs: {
      description: {
        story: "Previous sits at the start of the reading direction.",
      },
    },
  },
  render: () => `
    <div dir="rtl" lang="ar">
      ${pagination({
        current: 4,
        total: 9,
        href: "#page-{page}",
        label: "ترقيم الصفحات",
        previousLabel: "السابق",
        nextLabel: "التالي",
        pageLabel: "صفحة",
      })}
    </div>
  `,
};
