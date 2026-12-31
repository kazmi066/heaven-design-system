import type { Meta, StoryObj } from "@storybook/html";
import "../button/button.js";
import "../checkbox-input/checkbox-input.js";
import "./drawer.js";
import { DRAWER_SIDES } from "./drawer.constants.js";
import type { DrawerStoryArgs } from "./drawer.types.js";

let instances = 0;

const drawer = ({
  heading = "",
  side = "end",
  closeLabel = "Close",
}: DrawerStoryArgs): string => {
  const id = `drawer-story-${++instances}`;

  return `
    <hds-button variant="secondary" commandfor="${id}" command="--show-modal">Filter results</hds-button>
    <hds-drawer id="${id}" heading="${heading}" side="${side}" close-label="${closeLabel}">
      <hds-checkbox-input label="Open now"></hds-checkbox-input>
      <hds-checkbox-input label="Step-free access"></hds-checkbox-input>
      <hds-checkbox-input label="Parking nearby"></hds-checkbox-input>
      <div slot="actions">
        <hds-button commandfor="${id}" command="--close" value="apply">Show results</hds-button>
      </div>
    </hds-drawer>
  `;
};

const meta = {
  title: "Components/Drawer",
  component: "hds-drawer",
  argTypes: {
    heading: { control: "text", description: "Title and name of the drawer." },
    side: {
      control: "select",
      options: DRAWER_SIDES,
      description: "The edge it slides in from.",
      table: { defaultValue: { summary: "end" } },
    },
    closeLabel: { control: "text" },
  },
  parameters: {
    docs: {
      description: {
        component:
          "`hds-drawer` is a dialog that slides in from the edge of the screen. It opens, closes, and returns focus the same way as `hds-dialog`, and takes the same commands.",
      },
    },
  },
} satisfies Meta<DrawerStoryArgs>;

export default meta;
type Story = StoryObj<DrawerStoryArgs>;

export const Playground: Story = {
  args: { heading: "Filter results", side: "end", closeLabel: "Close" },
  render: drawer,
};

export const Bottom: Story = {
  args: { heading: "Filter results", side: "bottom" },
  render: drawer,
};
