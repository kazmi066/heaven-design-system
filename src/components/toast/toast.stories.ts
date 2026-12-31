import type { Meta, StoryObj } from "@storybook/html";
import "../button/button.js";
import "./toast.js";
import { TOAST_VARIANTS } from "./toast.constants.js";
import type { ToastStoryArgs } from "./toast.types.js";

const meta = {
  title: "Components/Toast",
  component: "hds-toast",
  argTypes: {
    message: { control: "text", description: "Storybook-only: the message." },
    variant: {
      control: "select",
      options: TOAST_VARIANTS,
      description: "Storybook-only: the variant passed to `show()`.",
    },
  },
  parameters: {
    docs: {
      description: {
        component:
          '`hds-toast` is the place on the page where short messages appear. Put one near the end of `body`, then call `show("Saved")` on it, or point a button at it with `command="--show-success"`. Messages stay until someone closes them, unless you set a `duration`.',
      },
      story: { inline: false, iframeHeight: 320 },
    },
  },
} satisfies Meta<ToastStoryArgs>;

export default meta;
type Story = StoryObj<ToastStoryArgs>;

export const Playground: Story = {
  args: { message: "Your changes were saved.", variant: "success" },
  render: ({ message = "", variant = "info" }) => `
    <hds-button commandfor="toast" command="--show-${variant}" value="${message}">Show message</hds-button>
    <hds-toast id="toast"></hds-toast>
  `,
};

export const WithAnAction: Story = {
  parameters: {
    docs: {
      description: {
        story:
          "A message with an action never closes by itself. Keep the same action somewhere else on the page as well.",
      },
    },
  },
  render: () => {
    const example = document.createElement("div");
    example.innerHTML = `
      <hds-button variant="secondary">Archive message</hds-button>
      <hds-toast></hds-toast>
    `;
    example.querySelector("hds-button")?.addEventListener("click", () => {
      const toast = example.querySelector("hds-toast");
      toast?.show("Message archived.", {
        variant: "success",
        action: {
          label: "Undo",
          onClick: () => toast.show("Message is back in your inbox."),
        },
      });
    });
    return example;
  },
};
