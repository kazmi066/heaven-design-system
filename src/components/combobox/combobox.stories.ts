import type { Meta, StoryObj } from "@storybook/html";
import "./combobox.js";
import type { ComboboxStoryArgs } from "./combobox.types.js";

const COUNTRIES = `
    <option value="be">Belgium</option>
    <option value="ci">Côte d’Ivoire</option>
    <option value="hr">Croatia</option>
    <option value="fr">France</option>
    <option value="de">Germany</option>
    <option value="ie">Ireland</option>
    <option value="it">Italy</option>
    <option value="nl">Netherlands</option>
    <option value="pl">Poland</option>
    <option value="pt">Portugal</option>
    <option value="es">Spain</option>
    <option value="se">Sweden</option>
`;

const combobox = ({
  label = "",
  hint = "",
  value = "",
  placeholder = "",
  errorMessage = "",
  disabled = false,
  required = false,
}: ComboboxStoryArgs): string => `
  <hds-combobox
    label="${label}"
    hint="${hint}"
    name="country"
    value="${value}"
    placeholder="${placeholder}"
    error-message="${errorMessage}"
    ${disabled ? "disabled" : ""}
    ${required ? "required" : ""}
  >${COUNTRIES}</hds-combobox>
`;

const meta = {
  title: "Components/Combobox",
  component: "hds-combobox",
  argTypes: {
    label: { control: "text" },
    hint: { control: "text" },
    value: {
      control: "text",
      description: "The `value` of the chosen option.",
    },
    placeholder: { control: "text" },
    errorMessage: { control: "text" },
    disabled: { control: "boolean" },
    required: { control: "boolean" },
  },
  parameters: {
    docs: {
      description: {
        component:
          "`hds-combobox` is a select people can type in to shorten a long list. Put `option` elements inside. It only accepts options from the list and sends their `value` with the form.",
      },
      story: { inline: false, iframeHeight: 420 },
    },
  },
} satisfies Meta<ComboboxStoryArgs>;

export default meta;
type Story = StoryObj<ComboboxStoryArgs>;

export const Playground: Story = {
  args: {
    label: "Country of birth",
    hint: "Start typing to shorten the list.",
    value: "",
    placeholder: "",
    errorMessage: "",
    disabled: false,
    required: false,
  },
  render: combobox,
};

export const States: Story = {
  render: () => `
    <fieldset class="sb-fieldset">
      <legend>States</legend>
      ${combobox({ label: "Chosen", value: "fr" })}
      ${combobox({ label: "Required", required: true })}
      ${combobox({ label: "Error", errorMessage: "Choose your country of birth." })}
      ${combobox({ label: "Disabled", value: "it", disabled: true })}
    </fieldset>
  `,
};
