import type { Meta, StoryObj } from "@storybook/html";
import "../button/button.js";
import "./popover.js";
import type { PopoverStoryArgs } from "./popover.types.js";

const popover = ({ trigger = "", content = "" }: PopoverStoryArgs): string => `
  <hds-popover>
    <hds-button variant="soft">${trigger}</hds-button>
    <div popover>
      <p>${content}</p>
    </div>
  </hds-popover>
`;

const meta = {
  title: "Components/Popover",
  component: "hds-popover",
  argTypes: {
    trigger: {
      control: "text",
      description: "Storybook-only: the text of the button.",
    },
    content: {
      control: "text",
      description: "Storybook-only: the text in the panel.",
    },
  },
  parameters: {
    docs: {
      description: {
        component:
          "`hds-popover` shows extra content next to a button. The first child is the button and the element with `popover` is the panel. It works on touch, unlike a tooltip, and can hold links and buttons. Escape or a click outside closes it.",
      },
      story: { inline: false, iframeHeight: 280 },
    },
  },
} satisfies Meta<PopoverStoryArgs>;

export default meta;
type Story = StoryObj<PopoverStoryArgs>;

export const Playground: Story = {
  args: {
    trigger: "Why do we ask?",
    content: "We use your date of birth to check which rate applies to you.",
  },
  render: popover,
};

export const WithActions: Story = {
  parameters: {
    docs: {
      description: {
        story:
          'The panel can hold links and buttons. A button with `command="hide-popover"` closes it.',
      },
    },
  },
  render: () => `
    <hds-popover>
      <hds-button variant="soft">Share</hds-button>
      <div popover id="share-panel">
        <p>Anyone with <a href="#link">this link</a> can see the application.</p>
        <hds-button size="sm" command="hide-popover" commandfor="share-panel">Done</hds-button>
      </div>
    </hds-popover>
  `,
};
