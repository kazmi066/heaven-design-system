import type { Meta, StoryObj } from "@storybook/html";
import "./progress.js";
import type { ProgressStoryArgs } from "./progress.types.js";

const progress = ({
  label = "",
  value,
  max = 100,
  valueText = "",
}: ProgressStoryArgs): string => `
  <hds-progress
    label="${label}"
    ${value === undefined ? "" : `value="${value}"`}
    ${max === 100 ? "" : `max="${max}"`}
    ${valueText ? `value-text="${valueText}"` : ""}
    style="inline-size: min(22rem, 80vw)"
  ></hds-progress>
`;

const meta = {
  title: "Components/Progress",
  component: "hds-progress",
  argTypes: {
    label: { control: "text", description: "What is in progress." },
    value: {
      control: "number",
      description: "How much is done. Leave it out while you do not know.",
    },
    max: {
      control: "number",
      description: "The value when everything is done.",
      table: { defaultValue: { summary: "100" } },
    },
    valueText: {
      control: "text",
      description: "Text shown instead of the percentage.",
    },
  },
  parameters: {
    docs: {
      description: {
        component:
          "`hds-progress` shows how far along a task is, such as an upload. It uses a native `progress` element with a visible label. Without a `value`, the bar moves to show that work goes on.",
      },
    },
  },
} satisfies Meta<ProgressStoryArgs>;

export default meta;
type Story = StoryObj<ProgressStoryArgs>;

export const Playground: Story = {
  args: { label: "Uploading passport.pdf", value: 60, max: 100, valueText: "" },
  render: progress,
};

export const States: Story = {
  render: () => `
    <div style="display: grid; gap: var(--hds-space-lg)">
      ${[
        { label: "Not started", value: 0 },
        { label: "Uploading passport.pdf", value: 60 },
        {
          label: "Uploading documents",
          value: 3,
          max: 8,
          valueText: "3 of 8 files",
        },
        { label: "Upload complete", value: 100 },
        { label: "Checking your file", valueText: "This can take a minute" },
      ]
        .map(progress)
        .join("")}
    </div>
  `,
};
