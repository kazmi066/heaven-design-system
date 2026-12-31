import type { Meta, StoryObj } from "@storybook/html";
import "../checkbox-input/checkbox-input.js";
import "../radio-input/radio-input.js";
import "../text-input/text-input.js";
import "./fieldset.js";
import type { FieldsetStoryArgs } from "./fieldset.types.js";

const radios = ({
  label = "",
  hint = "",
  errorMessage = "",
  inline = false,
  required = false,
}: FieldsetStoryArgs): string => `
  <hds-fieldset
    label="${label}"
    ${hint ? `hint="${hint}"` : ""}
    ${errorMessage ? `error-message="${errorMessage}"` : ""}
    ${inline ? "inline" : ""}
    ${required ? "required" : ""}
  >
    <hds-radio-input label="Email" name="contact" value="email"></hds-radio-input>
    <hds-radio-input label="Phone" name="contact" value="phone"></hds-radio-input>
    <hds-radio-input label="Post" name="contact" value="post"></hds-radio-input>
  </hds-fieldset>
`;

const meta = {
  title: "Components/Fieldset",
  component: "hds-fieldset",
  argTypes: {
    label: { control: "text", description: "The question or group name." },
    hint: { control: "text" },
    errorMessage: {
      control: "text",
      description: "One message for the whole group.",
    },
    inline: {
      control: "boolean",
      description: "Puts short options side by side.",
      table: { defaultValue: { summary: "false" } },
    },
    required: {
      control: "boolean",
      description:
        "Adds an asterisk to the label. Set `required` on the fields too.",
      table: { defaultValue: { summary: "false" } },
    },
  },
  parameters: {
    docs: {
      description: {
        component:
          "`hds-fieldset` groups fields under one label, such as radios that answer the same question. It renders a native `fieldset` and `legend`, and connects the hint and the error to the group.",
      },
    },
  },
} satisfies Meta<FieldsetStoryArgs>;

export default meta;
type Story = StoryObj<FieldsetStoryArgs>;

export const Playground: Story = {
  args: {
    label: "How should we contact you?",
    hint: "We only write about this application.",
    errorMessage: "",
    inline: false,
    required: false,
  },
  render: radios,
};

export const Inline: Story = {
  render: () => `
    <hds-fieldset label="Do you own the property?" inline>
      <hds-radio-input label="Yes" name="owner" value="yes"></hds-radio-input>
      <hds-radio-input label="No" name="owner" value="no"></hds-radio-input>
    </hds-fieldset>
  `,
};

export const WithError: Story = {
  name: "With Error",
  render: () => `
    <hds-fieldset
      label="Which documents can you send?"
      hint="Choose all that apply."
      error-message="Choose at least one document."
      required
    >
      <hds-checkbox-input label="Passport" name="documents" value="passport"></hds-checkbox-input>
      <hds-checkbox-input label="Driving licence" name="documents" value="licence"></hds-checkbox-input>
    </hds-fieldset>
  `,
};

export const Address: Story = {
  render: () => `
    <hds-fieldset label="Your address" style="inline-size: min(22rem, 80vw)">
      <hds-text-input label="Street" name="street" autocomplete="street-address"></hds-text-input>
      <hds-text-input label="Town or city" name="town" autocomplete="address-level2"></hds-text-input>
      <hds-text-input label="Postcode" name="postcode" autocomplete="postal-code"></hds-text-input>
    </hds-fieldset>
  `,
};
