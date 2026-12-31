import type { Meta, StoryObj } from "@storybook/html";
import "../button/button.js";
import { DATE_INPUT_ORDERS } from "./date-input.constants.js";
import "./date-input.js";
import type { DateInputStoryArgs } from "./date-input.types.js";

const dateInput = ({
  label = "",
  hint = "",
  name = "",
  value = "",
  order = "dmy",
  errorMessage = "",
  disabled = false,
  required = false,
}: DateInputStoryArgs): string => `
  <hds-date-input
    label="${label}"
    ${hint ? `hint="${hint}"` : ""}
    name="${name}"
    ${value ? `value="${value}"` : ""}
    order="${order}"
    ${errorMessage ? `error-message="${errorMessage}"` : ""}
    ${disabled ? "disabled" : ""}
    ${required ? "required" : ""}
  ></hds-date-input>
`;

const meta = {
  title: "Components/Date Input",
  component: "hds-date-input",
  argTypes: {
    label: { control: "text" },
    hint: { control: "text" },
    name: { control: "text" },
    value: { control: "text", description: "The date as YYYY-MM-DD." },
    order: {
      control: "select",
      options: DATE_INPUT_ORDERS,
      description: "The order of day, month, and year.",
      table: { defaultValue: { summary: "dmy" } },
    },
    errorMessage: {
      control: "text",
      description: "Validation message shown below the fields.",
    },
    disabled: { control: "boolean" },
    required: { control: "boolean" },
  },
  parameters: {
    docs: {
      description: {
        component:
          "`hds-date-input` asks for a date people already know, in three small fields. The form gets one value, written as YYYY-MM-DD. A half-filled date, or one that is not on the calendar, blocks the form and shows an error once people leave the field.",
      },
    },
  },
} satisfies Meta<DateInputStoryArgs>;

export default meta;
type Story = StoryObj<DateInputStoryArgs>;

export const Playground: Story = {
  args: {
    label: "Date of birth",
    hint: "For example, 27 3 1985",
    name: "birth",
    value: "",
    order: "dmy",
    errorMessage: "",
    disabled: false,
    required: false,
  },
  render: dateInput,
};

export const States: Story = {
  render: () => `
    <fieldset class="sb-fieldset">
      <legend>States</legend>
      <hds-date-input label="Default"></hds-date-input>
      <hds-date-input label="Filled in" value="1985-03-27"></hds-date-input>
      <hds-date-input label="Required" required></hds-date-input>
      <hds-date-input label="Invalid" value="2031-01-01" error-message="Date of birth must be in the past."></hds-date-input>
      <hds-date-input label="Disabled" value="1985-03-27" disabled></hds-date-input>
    </fieldset>
  `,
};

export const SubmitValidation: Story = {
  name: "Submit Validation",
  parameters: {
    docs: {
      description: {
        story:
          "Send the form empty, or with a date such as 31 February, to see the errors.",
      },
    },
  },
  render: () => {
    const form = document.createElement("form");

    form.style.display = "grid";
    form.style.gap = "var(--hds-space-md)";
    form.style.justifyItems = "start";
    form.innerHTML = `
      <hds-date-input label="Date of birth" hint="For example, 27 3 1985" name="birth" autocomplete="bday" required></hds-date-input>
      <hds-button type="submit">Submit</hds-button>
      <p data-status role="status" style="margin: 0; color: var(--hds-color-text-success); font-family: var(--hds-font-family)"></p>
    `;

    form.addEventListener("submit", (event) => {
      event.preventDefault();
      const status = form.querySelector("[data-status]");

      if (status) {
        status.textContent = `The form sends ${String(new FormData(form).get("birth"))}.`;
      }
    });

    return form;
  },
};
