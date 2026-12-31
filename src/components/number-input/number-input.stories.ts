import type { Meta, StoryObj } from "@storybook/html";
import "./number-input.js";
import type { NumberInputStoryArgs } from "./number-input.types.js";

const numberInput = ({
  label = "",
  hint = "",
  name = "",
  min = "",
  max = "",
  step = "",
  value = "",
  errorMessage = "",
  disabled = false,
  readonly = false,
  required = false,
}: NumberInputStoryArgs): string => `
  <hds-number-input
    label="${label}"
    hint="${hint}"
    name="${name}"
    min="${min}"
    max="${max}"
    step="${step}"
    value="${value}"
    error-message="${errorMessage}"
    ${disabled ? "disabled" : ""}
    ${readonly ? "readonly" : ""}
    ${required ? "required" : ""}
  ></hds-number-input>
`;

const meta = {
  title: "Components/Number Input",
  component: "hds-number-input",
  argTypes: {
    label: { control: "text" },
    hint: { control: "text" },
    name: { control: "text" },
    min: { control: "text", description: "The lowest value allowed." },
    max: { control: "text", description: "The highest value allowed." },
    step: { control: "text", description: "How far each step moves." },
    value: { control: "text" },
    errorMessage: { control: "text" },
    disabled: { control: "boolean" },
    readonly: { control: "boolean" },
    required: { control: "boolean" },
  },
  parameters: {
    docs: {
      description: {
        component:
          "`hds-number-input` asks for an amount people count or adjust. It wraps a native number input, so arrow keys and range checks work, and adds two buttons that are easy to press. Use a text input for numbers that are really codes, such as a phone or reference number.",
      },
    },
  },
} satisfies Meta<NumberInputStoryArgs>;

export default meta;
type Story = StoryObj<NumberInputStoryArgs>;

export const Playground: Story = {
  args: {
    label: "Number of children",
    hint: "Count everyone under 18.",
    name: "children",
    min: "0",
    max: "12",
    step: "",
    value: "2",
    errorMessage: "",
    disabled: false,
    readonly: false,
    required: false,
  },
  render: numberInput,
};

export const States: Story = {
  render: () => `
    <fieldset class="sb-fieldset">
      <legend>States</legend>
      ${numberInput({ label: "At the lowest value", min: "0", value: "0" })}
      ${numberInput({ label: "Required", required: true })}
      ${numberInput({ label: "Error", value: "40", errorMessage: "Enter a number from 0 to 12." })}
      ${numberInput({ label: "Read only", value: "3", readonly: true })}
      ${numberInput({ label: "Disabled", value: "3", disabled: true })}
    </fieldset>
  `,
};
