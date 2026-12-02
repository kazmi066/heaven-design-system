import type { Meta, StoryObj } from "@storybook/html";
import "../button/button.js";
import "./switch-input.js";
import type { HdsSwitchInput } from "./switch-input.js";
import type { SwitchInputStoryArgs } from "./switch-input.types.js";

const switchInput = ({
  label = "",
  name = "",
  value = "on",
  ariaLabel = "",
  errorMessage = "",
  checked = false,
  disabled = false,
  required = false,
}: SwitchInputStoryArgs): string => `
  <hds-switch-input
    label="${label}"
    name="${name}"
    value="${value}"
    ${ariaLabel ? `aria-label="${ariaLabel}"` : ""}
    ${errorMessage ? `error-message="${errorMessage}"` : ""}
    ${checked ? "checked" : ""}
    ${disabled ? "disabled" : ""}
    ${required ? "required" : ""}
  ></hds-switch-input>
`;

const meta = {
  title: "Components/Switch Input",
  component: "hds-switch-input",
  argTypes: {
    label: { control: "text" },
    name: { control: "text" },
    value: { control: "text" },
    ariaLabel: {
      control: "text",
      description: "Accessible name used when no visible label is provided.",
    },
    errorMessage: {
      control: "text",
      description: "Validation message shown below the switch.",
    },
    checked: { control: "boolean" },
    disabled: { control: "boolean" },
    required: { control: "boolean" },
  },
  parameters: {
    docs: {
      description: {
        component:
          '`hds-switch-input` turns a setting on or off straight away, such as email alerts or a high-contrast mode. It wraps a native checkbox with `role="switch"`, so it submits with forms, resets, and validates like `hds-checkbox-input`. Use a checkbox instead when the choice only takes effect after the user submits a form.',
      },
    },
  },
} satisfies Meta<SwitchInputStoryArgs>;

export default meta;
type Story = StoryObj<SwitchInputStoryArgs>;

export const Playground: Story = {
  args: {
    label: "Email me when my application status changes",
    name: "statusEmails",
    value: "yes",
    ariaLabel: "",
    errorMessage: "",
    checked: false,
    disabled: false,
    required: false,
  },
  render: switchInput,
};

export const States: Story = {
  render: () => `
    <fieldset class="sb-fieldset">
      <legend>States</legend>
      <hds-switch-input label="Off"></hds-switch-input>
      <hds-switch-input label="On" checked></hds-switch-input>
      <hds-switch-input label="Disabled" disabled></hds-switch-input>
      <hds-switch-input label="Disabled and on" checked disabled></hds-switch-input>
      <hds-switch-input label="Share my data with the research team" required error-message="Turn this on to take part in the study."></hds-switch-input>
    </fieldset>
  `,
};

const liveExample = (): HTMLElement => {
  const example = document.createElement("div");

  example.style.display = "grid";
  example.style.gap = "var(--hds-space-sm)";
  example.innerHTML = `
    <hds-switch-input label="Larger text" name="largeText"></hds-switch-input>
    <p data-preview style="margin: 0; color: var(--hds-color-text); font-family: var(--hds-font-family); transition: font-size var(--hds-duration-normal) var(--hds-ease-out);">
      Council tax bills for 2027 will be sent in March.
    </p>
  `;

  const toggle = example.querySelector<HdsSwitchInput>("hds-switch-input");
  const preview = example.querySelector<HTMLElement>("[data-preview]");

  if (!toggle || !preview) {
    throw new Error("Switch live story is unavailable.");
  }

  toggle.addEventListener("change", () => {
    preview.style.fontSize = toggle.checked
      ? "var(--hds-font-size-lg)"
      : "var(--hds-font-size-base)";
  });

  return example;
};

export const ImmediateEffect: Story = {
  name: "Immediate Effect",
  parameters: {
    docs: {
      description: {
        story:
          "A switch applies its setting as soon as it changes. Listen for the native `change` event and read `checked`.",
      },
    },
  },
  render: liveExample,
};

const validationExample = (): HTMLFormElement => {
  const form = document.createElement("form");

  form.noValidate = true;
  form.style.display = "grid";
  form.style.gap = "var(--hds-space-sm)";
  form.style.justifyItems = "start";
  form.innerHTML = `
    <hds-switch-input
      label="I confirm the details are correct"
      name="confirmed"
      value="yes"
      required
    ></hds-switch-input>
    <hds-button type="submit">Continue</hds-button>
    <p data-status role="status" style="margin: 0; color: var(--hds-color-text-success);" hidden></p>
  `;

  const toggle = form.querySelector<HdsSwitchInput>("hds-switch-input");
  const status = form.querySelector<HTMLElement>("[data-status]");

  if (!toggle || !status) {
    throw new Error("Switch validation story is unavailable.");
  }

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    toggle.errorMessage = "";

    if (toggle.validity.valueMissing) {
      toggle.errorMessage = "Confirm the details before continuing.";
      toggle.focus();
      status.hidden = true;
      return;
    }

    status.textContent = "Validation passed. The form is ready to submit.";
    status.hidden = false;
  });

  return form;
};

export const SubmitValidation: Story = {
  name: "Submit Validation",
  parameters: {
    docs: {
      description: {
        story:
          "Submit with the switch off to reveal an accessible error. The real checkbox stays in the form, so `FormData`, reset, and required validity keep working.",
      },
    },
  },
  render: validationExample,
};

export const RightToLeft: Story = {
  name: "Right To Left",
  parameters: {
    docs: {
      description: {
        story: "The thumb travels toward the end of the reading direction.",
      },
    },
  },
  render: () => `
    <div dir="rtl" style="display: grid; gap: var(--hds-space-sm);">
      <hds-switch-input label="إشعارات البريد الإلكتروني" lang="ar"></hds-switch-input>
      <hds-switch-input label="إشعارات البريد الإلكتروني" lang="ar" checked></hds-switch-input>
    </div>
  `,
};
