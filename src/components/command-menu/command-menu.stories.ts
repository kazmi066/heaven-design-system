import type { Meta, StoryObj } from "@storybook/html";
import "../button/button.js";
import "./command-menu.js";
import type { CommandMenuStoryArgs } from "./command-menu.types.js";

const meta = {
  title: "Components/Command Menu",
  component: "hds-command-menu",
  argTypes: {
    heading: {
      control: "text",
      description: "Names the menu and its search field for screen readers.",
    },
    placeholder: { control: "text" },
    shortcut: {
      control: "text",
      description: "A letter that opens it together with Ctrl or Command.",
    },
  },
  parameters: {
    docs: {
      description: {
        component:
          "`hds-command-menu` finds a page or an action by name. Put links and buttons inside, in groups if you like. Typing filters them, the arrow keys move, and Enter chooses. It opens and closes like `hds-dialog`.",
      },
      story: { inline: false, iframeHeight: 520 },
    },
  },
} satisfies Meta<CommandMenuStoryArgs>;

export default meta;
type Story = StoryObj<CommandMenuStoryArgs>;

export const Playground: Story = {
  args: {
    heading: "Search pages and actions",
    placeholder: "Search pages and actions",
    shortcut: "k",
  },
  render: ({ heading = "", placeholder = "", shortcut = "" }) => `
    <hds-button variant="secondary" commandfor="command-menu" command="--show-modal">Search</hds-button>
    <hds-command-menu id="command-menu" heading="${heading}" placeholder="${placeholder}" shortcut="${shortcut}">
      <div aria-label="Pages">
        <a href="#applications">Applications</a>
        <a href="#payments" data-keywords="invoices bills">Payments</a>
        <a href="#messages">Messages</a>
      </div>
      <div aria-label="Actions">
        <button type="button">Start an application</button>
        <button type="button">Change contact details</button>
        <button type="button" disabled>Close account</button>
      </div>
    </hds-command-menu>
  `,
};
