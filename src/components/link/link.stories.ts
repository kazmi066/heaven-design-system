import type { Meta, StoryObj } from "@storybook/html";
import "./link.js";
import { LINK_VARIANTS } from "./link.constants.js";
import type { LinkStoryArgs } from "./link.types.js";

const link = ({
  variant = "default",
  arrow = false,
  newTab = false,
  text = "",
}: LinkStoryArgs): string =>
  `<hds-link variant="${variant}" ${arrow ? "arrow" : ""}><a href="#guidance" ${newTab ? 'target="_blank"' : ""}>${text}</a></hds-link>`;

const meta = {
  title: "Components/Link",
  component: "hds-link",
  argTypes: {
    variant: {
      control: "select",
      options: LINK_VARIANTS,
      table: { defaultValue: { summary: "default" } },
    },
    arrow: {
      control: "boolean",
      description: "Adds an arrow, for a link on its own line.",
    },
    newTab: {
      control: "boolean",
      description: 'Storybook-only: sets `target="_blank"` on the link.',
    },
    text: {
      control: "text",
      description: "Storybook-only: the text of the link.",
    },
  },
  parameters: {
    docs: {
      description: {
        component:
          "`hds-link` styles the `a` you put inside it. A link that opens a new tab gets an icon, and screen readers hear that it does.",
      },
    },
  },
} satisfies Meta<LinkStoryArgs>;

export default meta;
type Story = StoryObj<LinkStoryArgs>;

export const Playground: Story = {
  args: {
    variant: "default",
    arrow: false,
    newTab: false,
    text: "Check if you can apply",
  },
  render: (args) =>
    `<div style="color: var(--hds-color-text); font-family: var(--hds-font-family)">${link(args)}</div>`,
};

export const Variants: Story = {
  render: () => `
    <div style="display: grid; justify-items: start; gap: var(--hds-space-md); color: var(--hds-color-text); font-family: var(--hds-font-family)">
      <p style="margin: 0">Before you start, ${link({ text: "check if you can apply" })}.</p>
      <p style="margin: 0">Last updated by ${link({ variant: "quiet", text: "the licensing team" })}.</p>
      ${link({ arrow: true, text: "See all services" })}
      ${link({ newTab: true, text: "Read the law" })}
    </div>
  `,
};
