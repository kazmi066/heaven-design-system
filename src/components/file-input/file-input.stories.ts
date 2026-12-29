import type { Meta, StoryObj } from "@storybook/html";
import "../button/button.js";
import "./file-input.js";
import type { HdsFileInput } from "./file-input.js";
import type { FileInputStoryArgs } from "./file-input.types.js";

const fileInput = ({
  label = "",
  hint = "",
  name = "",
  accept = "",
  errorMessage = "",
  multiple = false,
  disabled = false,
  required = false,
}: FileInputStoryArgs): string => `
  <hds-file-input
    label="${label}"
    hint="${hint}"
    name="${name}"
    ${accept ? `accept="${accept}"` : ""}
    ${errorMessage ? `error-message="${errorMessage}"` : ""}
    ${multiple ? "multiple" : ""}
    ${disabled ? "disabled" : ""}
    ${required ? "required" : ""}
  ></hds-file-input>
`;

const meta = {
  title: "Components/File Input",
  component: "hds-file-input",
  argTypes: {
    label: { control: "text" },
    hint: { control: "text" },
    name: { control: "text" },
    accept: {
      control: "text",
      description: "File types the picker offers, as in HTML.",
    },
    multiple: {
      control: "boolean",
      description: "Lets people choose more than one file.",
      table: { defaultValue: { summary: "false" } },
    },
    errorMessage: {
      control: "text",
      description: "Validation message shown below the field.",
    },
    disabled: { control: "boolean" },
    required: { control: "boolean" },
  },
  parameters: {
    docs: {
      description: {
        component:
          "`hds-file-input` is a native file input with a label, a hint, and a validation error region. People can choose a file or drop one on the field. The button text comes from the browser, in the browser's language. The files are sent and reset with the surrounding form.",
      },
    },
  },
} satisfies Meta<FileInputStoryArgs>;

export default meta;
type Story = StoryObj<FileInputStoryArgs>;

export const Playground: Story = {
  args: {
    label: "Proof of address",
    hint: "PDF, JPG, or PNG, up to 10MB.",
    name: "proof",
    accept: ".pdf,.jpg,.jpeg,.png",
    errorMessage: "",
    multiple: false,
    disabled: false,
    required: false,
  },
  render: fileInput,
};

export const States: Story = {
  render: () => `
    <fieldset class="sb-fieldset">
      <legend>States</legend>
      <hds-file-input label="Default"></hds-file-input>
      <hds-file-input label="Several files" multiple></hds-file-input>
      <hds-file-input label="Required" required></hds-file-input>
      <hds-file-input label="Invalid" error-message="Choose a file smaller than 10MB."></hds-file-input>
      <hds-file-input label="Disabled" disabled></hds-file-input>
    </fieldset>
  `,
};

const MAX_BYTES = 10 * 1024 * 1024;

const validationExample = (): HTMLFormElement => {
  const form = document.createElement("form");

  form.noValidate = true;
  form.style.display = "grid";
  form.style.gap = "var(--hds-space-sm)";
  form.style.justifyItems = "start";
  form.style.width = "min(22rem, 80vw)";
  form.innerHTML = `
    <hds-file-input
      label="Proof of address"
      hint="PDF, JPG, or PNG, up to 10MB."
      name="proof"
      accept=".pdf,.jpg,.jpeg,.png"
      required
      style="inline-size: 100%"
    ></hds-file-input>
    <hds-button type="submit">Submit</hds-button>
    <p data-status role="status" style="margin: 0; color: var(--hds-color-text-success);"></p>
  `;

  const field = form.querySelector<HdsFileInput>("hds-file-input");
  const status = form.querySelector<HTMLElement>("[data-status]");

  if (!field || !status) {
    throw new Error("File input validation story is unavailable.");
  }

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const file = field.files?.[0];

    field.errorMessage = "";
    status.textContent = "";

    if (!file) {
      field.errorMessage = "Choose a file.";
    } else if (file.size > MAX_BYTES) {
      field.errorMessage = "Choose a file smaller than 10MB.";
    }

    if (field.errorMessage) {
      field.focus();
      return;
    }

    status.textContent = "Validation passed. The form is ready to submit.";
  });

  return form;
};

export const SubmitValidation: Story = {
  name: "Submit Validation",
  parameters: {
    docs: {
      description: {
        story:
          "Submit with no file, or with one over 10MB, to see an error. Read the chosen files from `files`.",
      },
    },
  },
  render: validationExample,
};
