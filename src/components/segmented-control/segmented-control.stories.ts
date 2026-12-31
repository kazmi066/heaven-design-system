import type { Meta, StoryObj } from "@storybook/html";
import "../fieldset/fieldset.js";
import "./segmented-control.js";
import type { SegmentedControlStoryArgs } from "./segmented-control.types.js";

let instances = 0;

const segments = ({
  label = "",
  disabled = false,
}: SegmentedControlStoryArgs): string => {
  const name = `view-${++instances}`;
  const off = disabled ? "disabled" : "";

  return `
    <hds-segmented-control aria-label="${label}">
      <label><input type="radio" name="${name}" value="list" checked ${off}>List</label>
      <label><input type="radio" name="${name}" value="map" ${off}>Map</label>
      <label><input type="radio" name="${name}" value="calendar" ${off}>Calendar</label>
    </hds-segmented-control>
  `;
};

const meta = {
  title: "Components/Segmented Control",
  component: "hds-segmented-control",
  argTypes: {
    label: {
      control: "text",
      description: "Storybook-only: the `aria-label` of the group.",
    },
    disabled: {
      control: "boolean",
      description: "Storybook-only: disables every radio.",
    },
  },
  parameters: {
    docs: {
      description: {
        component:
          "`hds-segmented-control` shows two to five short choices side by side. You write native radios inside, so the arrow keys, forms, and resets work without a script.",
      },
    },
  },
} satisfies Meta<SegmentedControlStoryArgs>;

export default meta;
type Story = StoryObj<SegmentedControlStoryArgs>;

export const Playground: Story = {
  args: { label: "View", disabled: false },
  render: segments,
};

export const InAForm: Story = {
  parameters: {
    docs: {
      description: {
        story: "In a form, a fieldset gives the group a visible label.",
      },
    },
  },
  render: () => `
    <hds-fieldset label="How often should we write to you?">
      <hds-segmented-control>
        <label><input type="radio" name="often" value="week" checked>Weekly</label>
        <label><input type="radio" name="often" value="month">Monthly</label>
      </hds-segmented-control>
    </hds-fieldset>
  `,
};
