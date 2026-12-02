import type { Meta, StoryObj } from "@storybook/html";
import "./dialog.js";
import "../button/button.js";
import "../text-input/text-input.js";
import type { HdsDialog } from "./dialog.js";
import type { DialogStoryArgs } from "./dialog.types.js";

let storyInstance = 0;

const dialog = ({
  heading = "",
  message = "",
  closeLabel = "Close",
}: DialogStoryArgs): string => {
  const id = `hds-dialog-story-${++storyInstance}`;

  return `
    <hds-button commandfor="${id}" command="--show-modal">Open dialog</hds-button>
    <hds-dialog id="${id}" heading="${heading}" close-label="${closeLabel}">
      <p>${message}</p>
      <div slot="actions">
        <hds-button variant="secondary" commandfor="${id}" command="--close" value="cancel">Cancel</hds-button>
        <hds-button commandfor="${id}" command="--close" value="confirm">Continue</hds-button>
      </div>
    </hds-dialog>
  `;
};

const meta = {
  title: "Components/Dialog",
  component: "hds-dialog",
  parameters: {
    docs: {
      description: {
        component:
          '`hds-dialog` asks the user to confirm, decide, or fill in something before they carry on. It wraps a native modal `<dialog>`, so the browser makes the page inert, keeps focus inside, closes on `Esc`, and returns focus to the button that opened it. Open it from any button with `commandfor="<id>" command="--show-modal"`, or call `showModal()`. Close it with `command="--close"`; the button\'s `value` becomes `returnValue`, which you read in a `close` listener. Put `autofocus` on the first field, or on the safe choice in a destructive confirmation. The `heading` names the dialog for screen readers, so always set it.',
      },
    },
  },
  argTypes: {
    heading: {
      control: "text",
      description: "Title of the dialog. It also gives the dialog its name.",
    },
    closeLabel: {
      control: "text",
      description: "Accessible name of the close button.",
      table: { defaultValue: { summary: "Close" } },
    },
    message: {
      control: "text",
      description: "Storybook-only: text of the paragraph inside the dialog.",
    },
  },
} satisfies Meta<DialogStoryArgs>;

export default meta;
type Story = StoryObj<DialogStoryArgs>;

export const Playground: Story = {
  args: {
    heading: "Continue to payment?",
    message:
      "You will pay £35.00 for a replacement parking permit. You cannot change your answers after this point.",
    closeLabel: "Close",
  },
  render: dialog,
};

const confirmationExample = (): HTMLElement => {
  const example = document.createElement("div");

  example.style.display = "grid";
  example.style.gap = "var(--hds-space-sm)";
  example.style.justifyItems = "center";
  example.innerHTML = `
    <hds-button variant="danger" commandfor="delete-application" command="--show-modal">Delete application</hds-button>
    <p data-result role="status" style="margin: 0; color: var(--hds-color-text-weak); font-family: var(--hds-font-family); font-size: var(--hds-font-size-sm);"></p>
    <hds-dialog id="delete-application" heading="Delete this application?">
      <p>Your answers will be removed and you will need to start again. This cannot be undone.</p>
      <div slot="actions">
        <hds-button variant="secondary" commandfor="delete-application" command="--close" value="keep" autofocus>Keep application</hds-button>
        <hds-button variant="danger" commandfor="delete-application" command="--close" value="delete">Delete application</hds-button>
      </div>
    </hds-dialog>
  `;

  const confirm = example.querySelector<HdsDialog>("hds-dialog");
  const result = example.querySelector<HTMLElement>("[data-result]");

  if (!confirm || !result) {
    throw new Error("Dialog confirmation story is unavailable.");
  }

  confirm.addEventListener("close", () => {
    result.textContent =
      confirm.returnValue === "delete"
        ? "Application deleted."
        : "Nothing was deleted.";
  });

  return example;
};

export const Confirmation: Story = {
  parameters: {
    docs: {
      description: {
        story:
          "A destructive confirmation puts `autofocus` on the safe choice. The `close` listener reads `returnValue`, which is empty when the user presses `Esc` or the close button.",
      },
    },
  },
  render: confirmationExample,
};

const formExample = (): HTMLElement => {
  const example = document.createElement("div");

  example.innerHTML = `
    <hds-button variant="secondary" commandfor="change-email" command="--show-modal">Change email address</hds-button>
    <hds-dialog id="change-email" heading="Change your email address">
      <form id="change-email-form" novalidate style="display: grid; gap: var(--hds-space-md);">
        <p style="margin: 0;">We will send a link to the new address to confirm it.</p>
        <hds-text-input label="Email address" name="email" type="email" autocomplete="email" required autofocus></hds-text-input>
      </form>
      <div slot="actions">
        <hds-button variant="secondary" commandfor="change-email" command="--close">Cancel</hds-button>
        <hds-button type="submit" form="change-email-form">Send link</hds-button>
      </div>
    </hds-dialog>
  `;

  const modal = example.querySelector<HdsDialog>("hds-dialog");
  const form = example.querySelector<HTMLFormElement>("form");
  const field = example.querySelector<
    HTMLElement & {
      value: string;
      errorMessage: string;
      validity: ValidityState;
    }
  >("hds-text-input");

  if (!modal || !form || !field) {
    throw new Error("Dialog form story is unavailable.");
  }

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    field.errorMessage = "";

    if (!field.validity.valid) {
      field.errorMessage = "Enter an email address, like name@example.com";
      field.focus();
      return;
    }

    modal.close("sent");
    form.reset();
  });

  return example;
};

export const WithForm: Story = {
  name: "With Form",
  parameters: {
    docs: {
      description: {
        story:
          "Put a form in the dialog body and `autofocus` on its first field. Close the dialog from the submit handler once the form is valid.",
      },
    },
  },
  render: formExample,
};

export const Translated: Story = {
  parameters: {
    docs: {
      description: {
        story:
          "Set `close-label` to translate the close button, here in Welsh.",
      },
    },
  },
  render: () => `
    <div lang="cy">
      <hds-button commandfor="session-cy" command="--show-modal">Agor</hds-button>
      <hds-dialog id="session-cy" heading="Bydd eich sesiwn yn dod i ben yn fuan" close-label="Cau">
        <p>Cadwch eich cynnydd neu bydd angen i chi ddechrau eto.</p>
        <div slot="actions">
          <hds-button commandfor="session-cy" command="--close" autofocus>Aros wedi mewngofnodi</hds-button>
        </div>
      </hds-dialog>
    </div>
  `,
};

export const RightToLeft: Story = {
  name: "Right To Left",
  parameters: {
    docs: {
      description: {
        story:
          "The close button sits at the end of the heading row in the reading direction.",
      },
    },
  },
  render: () => `
    <div dir="rtl" lang="ar">
      <hds-button commandfor="rtl-dialog" command="--show-modal">فتح</hds-button>
      <hds-dialog id="rtl-dialog" heading="هل تريد المتابعة؟" close-label="إغلاق">
        <p>لا يمكنك تغيير إجاباتك بعد هذه الخطوة.</p>
        <div slot="actions">
          <hds-button variant="secondary" commandfor="rtl-dialog" command="--close">إلغاء</hds-button>
          <hds-button commandfor="rtl-dialog" command="--close" value="confirm">متابعة</hds-button>
        </div>
      </hds-dialog>
    </div>
  `,
};
