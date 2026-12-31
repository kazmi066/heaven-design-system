import type { Meta, StoryObj } from "@storybook/html";
import "./steps.js";
import type { StepsStoryArgs } from "./steps.types.js";

const STEPS = ["Your details", "Your vehicle", "Payment", "Check and send"];

const steps = ({
  current = 2,
  vertical = false,
  complete = false,
}: StepsStoryArgs): string => `
  <hds-steps ${vertical ? "vertical" : ""} ${complete ? "complete" : ""}>
    <ol aria-label="Progress">
      ${STEPS.map((step, index) => {
        const isCurrent = !complete && index + 1 === current;
        const isDone = complete || index + 1 < current;

        return `<li ${isCurrent ? 'aria-current="step"' : ""}>${isDone ? `<a href="#step-${index + 1}">${step}</a>` : step}</li>`;
      }).join("")}
    </ol>
  </hds-steps>
`;

const meta = {
  title: "Components/Steps",
  component: "hds-steps",
  argTypes: {
    current: {
      control: { type: "number", min: 1, max: STEPS.length },
      description: 'Storybook-only: moves `aria-current="step"`.',
    },
    vertical: {
      control: "boolean",
      description: "Stacks the steps at every width.",
      table: { defaultValue: { summary: "false" } },
    },
    complete: {
      control: "boolean",
      description: "Marks every step as done.",
      table: { defaultValue: { summary: "false" } },
    },
  },
  parameters: {
    layout: "padded",
    docs: {
      description: {
        component:
          '`hds-steps` shows where people are in a longer task. It styles a native `ol`. Put `aria-current="step"` on the step people are on, and the ones before it are drawn as done. The steps sit in a row when there is room, and stack when there is not.',
      },
    },
  },
} satisfies Meta<StepsStoryArgs>;

export default meta;
type Story = StoryObj<StepsStoryArgs>;

export const Playground: Story = {
  args: { current: 2, vertical: false, complete: false },
  render: steps,
};

export const Vertical: Story = {
  render: () => `
    <hds-steps vertical>
      <ol aria-label="Your application">
        <li>Application received <p>4 January 2027</p></li>
        <li>Documents checked <p>9 January 2027</p></li>
        <li aria-current="step">Decision <p>We will write to you by 30 January.</p></li>
        <li>Permit sent</li>
      </ol>
    </hds-steps>
  `,
};

export const Complete: Story = {
  render: () => steps({ complete: true }),
};
