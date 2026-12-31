import type { Meta, StoryObj } from "@storybook/html";
import "../button/button.js";
import "./tooltip.js";
import { TOOLTIP_PLACEMENTS } from "./tooltip.constants.js";
import type { TooltipStoryArgs } from "./tooltip.types.js";

const meta = {
  title: "Components/Tooltip",
  component: "hds-tooltip",
  argTypes: {
    text: { control: "text", description: "The text of the tooltip." },
    placement: {
      control: "select",
      options: TOOLTIP_PLACEMENTS,
      description: "The side it opens on when there is room.",
      table: { defaultValue: { summary: "top" } },
    },
  },
  parameters: {
    docs: {
      description: {
        component:
          "`hds-tooltip` adds a short note to a button or link. It opens on hover and on keyboard focus, stays while the pointer is over it, and closes with Escape. Touchscreens never show it, so use `hds-popover` for anything people need.",
      },
      story: { inline: false, iframeHeight: 200 },
    },
  },
} satisfies Meta<TooltipStoryArgs>;

export default meta;
type Story = StoryObj<TooltipStoryArgs>;

export const Playground: Story = {
  args: { text: "Saved for 30 days", placement: "top" },
  render: ({ text = "", placement = "top" }) => `
    <hds-tooltip text="${text}" placement="${placement}">
      <hds-button variant="soft">Save draft</hds-button>
    </hds-tooltip>
  `,
};

export const Link: Story = {
  render: () => `
    <p style="color: var(--hds-color-text); font-family: var(--hds-font-family)">
      Read the
      <hds-tooltip text="PDF, 2 MB"><a href="#guidance">full guidance</a></hds-tooltip>
      before you apply.
    </p>
  `,
};
