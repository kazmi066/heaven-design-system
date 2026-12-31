import type { Meta, StoryObj } from "@storybook/html";
import "../button/button.js";
import "../checkbox-input/checkbox-input.js";
import "../date-input/date-input.js";
import "../fieldset/fieldset.js";
import "../radio-input/radio-input.js";
import "../text-input/text-input.js";
import { ERROR_SUMMARY_HEADING } from "./error-summary.constants.js";
import "./error-summary.js";
import type { ErrorSummaryStoryArgs } from "./error-summary.types.js";

const errorSummary = ({
  heading = ERROR_SUMMARY_HEADING,
}: ErrorSummaryStoryArgs): string => `
  <hds-error-summary>
    <h2>${heading}</h2>
    <ul>
      <li><a href="#birth">Enter your date of birth</a></li>
      <li><a href="#postcode">Enter a postcode, like AA1 1AA</a></li>
    </ul>
  </hds-error-summary>
`;

const meta = {
  title: "Components/Error Summary",
  component: "hds-error-summary",
  argTypes: {
    heading: {
      control: "text",
      description: "Storybook-only: the heading you write inside.",
      table: { defaultValue: { summary: ERROR_SUMMARY_HEADING } },
    },
  },
  parameters: {
    layout: "padded",
    docs: {
      description: {
        component:
          "`hds-error-summary` lists what is wrong with a form and links to each field. Put it in the form, or name the form in `form`. It stays hidden until someone sends the form with errors. Then it fills itself from the fields and takes focus.",
      },
    },
  },
} satisfies Meta<ErrorSummaryStoryArgs>;

export default meta;
type Story = StoryObj<ErrorSummaryStoryArgs>;

export const Playground: Story = {
  args: { heading: ERROR_SUMMARY_HEADING },
  render: errorSummary,
};

export const InAForm: Story = {
  name: "In a Form",
  parameters: {
    docs: {
      description: { story: "Send the form empty to see the summary." },
    },
  },
  render: () => {
    const form = document.createElement("form");

    form.style.cssText =
      "display: grid; justify-items: start; gap: var(--hds-space-lg); max-inline-size: 30rem;";
    form.innerHTML = `
      <hds-error-summary style="inline-size: 100%"></hds-error-summary>
      <hds-text-input label="Full name" name="name" autocomplete="name" required></hds-text-input>
      <hds-date-input label="Date of birth" name="birth" autocomplete="bday" required></hds-date-input>
      <hds-fieldset label="How should we contact you?" required>
        <hds-radio-input label="Email" name="contact" value="email" required></hds-radio-input>
        <hds-radio-input label="Post" name="contact" value="post" required></hds-radio-input>
      </hds-fieldset>
      <hds-checkbox-input label="My answers are correct" name="correct" required></hds-checkbox-input>
      <hds-button type="submit">Send</hds-button>
      <p data-status role="status" style="margin: 0; color: var(--hds-color-text-success); font-family: var(--hds-font-family)"></p>
    `;

    form.addEventListener("submit", (event) => {
      event.preventDefault();
      const status = form.querySelector("[data-status]");

      if (status) {
        status.textContent = "The form was sent.";
      }
    });

    return form;
  },
};
