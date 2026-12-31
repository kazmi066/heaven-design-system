import type { Meta, StoryObj } from "@storybook/html";
import "./time-input.js";
import type { TimeInputStoryArgs } from "./time-input.types.js";

const timeInput = ({
  label = "",
  hint = "",
  name = "",
  min = "",
  max = "",
  value = "",
  errorMessage = "",
  disabled = false,
  readonly = false,
  required = false,
}: TimeInputStoryArgs): string => `
  <hds-time-input
    label="${label}"
    hint="${hint}"
    name="${name}"
    min="${min}"
    max="${max}"
    value="${value}"
    error-message="${errorMessage}"
    ${disabled ? "disabled" : ""}
    ${readonly ? "readonly" : ""}
    ${required ? "required" : ""}
  ></hds-time-input>
`;

const meta = {
  title: "Components/Time Input",
  component: "hds-time-input",
  argTypes: {
    label: { control: "text" },
    hint: { control: "text" },
    name: { control: "text" },
    min: { control: "text", description: "The earliest time, as `HH:MM`." },
    max: { control: "text", description: "The latest time, as `HH:MM`." },
    value: { control: "text", description: "The time, as `HH:MM`." },
    errorMessage: { control: "text" },
    disabled: { control: "boolean" },
    readonly: { control: "boolean" },
    required: { control: "boolean" },
  },
  parameters: {
    docs: {
      description: {
        component:
          "`hds-time-input` asks for a time of day. It wraps the native time input, so people see the 12 or 24 hour clock they are used to. The value is always `HH:MM` on a 24 hour clock.",
      },
    },
  },
} satisfies Meta<TimeInputStoryArgs>;

export default meta;
type Story = StoryObj<TimeInputStoryArgs>;

export const Playground: Story = {
  args: {
    label: "Preferred time",
    hint: "We are open from 9am to 5pm.",
    name: "time",
    min: "09:00",
    max: "17:00",
    value: "10:30",
    errorMessage: "",
    disabled: false,
    readonly: false,
    required: false,
  },
  render: timeInput,
};

export const States: Story = {
  render: () => `
    <fieldset class="sb-fieldset">
      <legend>States</legend>
      ${timeInput({ label: "Empty" })}
      ${timeInput({ label: "Required", required: true })}
      ${timeInput({ label: "Error", value: "19:00", errorMessage: "Choose a time from 9am to 5pm." })}
      ${timeInput({ label: "Read only", value: "10:30", readonly: true })}
      ${timeInput({ label: "Disabled", value: "10:30", disabled: true })}
    </fieldset>
  `,
};
