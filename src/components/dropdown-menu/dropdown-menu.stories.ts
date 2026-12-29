import type { Meta, StoryObj } from "@storybook/html";
import "./dropdown-menu.js";
import "../button/button.js";
import "../dialog/dialog.js";
import type {
  DropdownMenuStoryArgs,
  DropdownMenuStoryItem,
} from "./dropdown-menu.types.js";

const CHEVRON = `<span class="hds-dropdown-menu__chevron" slot="end"></span>`;

const icon = (path: string): string =>
  `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${path}</svg>`;

const DOWNLOAD_ICON = icon(
  `<path d="M12 4v11m-5-5 5 5 5-5"/><path d="M5 20h14"/>`,
);
const PRINT_ICON = icon(
  `<path d="M7 9V3h10v6"/><rect x="3" y="9" width="18" height="8" rx="2"/><path d="M7 14h10v7H7z"/>`,
);
const DELETE_ICON = icon(`<path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"/>`);

const defaultItems: DropdownMenuStoryItem[] = [
  { label: "View application", href: "#application" },
  { label: "Change contact details" },
  { label: "Download a copy" },
  { label: "Withdraw application", danger: true },
];

const item = ({
  label,
  href = "",
  danger = false,
  disabled = false,
}: DropdownMenuStoryItem): string => {
  const className = danger ? ' class="hds-dropdown-menu__item--danger"' : "";

  return href
    ? `<a href="${href}"${className}>${label}</a>`
    : `<button type="button"${className}${disabled ? " disabled" : ""}>${label}</button>`;
};

const dropdownMenu = ({
  label = "Manage application",
  disabled = false,
  items = defaultItems,
}: DropdownMenuStoryArgs): string => `
  <hds-dropdown-menu>
    <hds-button variant="secondary"${disabled ? " disabled" : ""}>${label}${CHEVRON}</hds-button>
    <div popover>
      <div>
        ${items
          .map((entry) =>
            entry.danger
              ? `<hr aria-hidden="true">${item(entry)}`
              : item(entry),
          )
          .join("")}
      </div>
    </div>
  </hds-dropdown-menu>
`;

const meta = {
  title: "Components/Dropdown Menu",
  component: "hds-dropdown-menu",
  parameters: {
    docs: {
      description: {
        component:
          '`hds-dropdown-menu` keeps a short list of actions behind one button. Write the trigger first, then a `<div popover>` holding one `<div>` of items: a `<button type="button">` for an action, an `<a href>` for a destination. The element wires the ids, roles, and `aria-expanded`, and places the menu beside the trigger, flipping it at the edge of the screen. `Enter`, `Space`, or the down arrow opens the menu on its first item, the arrow keys, `Home`, and `End` move through it, and `Esc` or `Tab` closes it. Listen for `click` on each item. Add `<span class="hds-dropdown-menu__chevron" slot="end"></span>` to the trigger to show that it opens a menu. Put actions that cannot be undone last, after an `<hr aria-hidden="true">`, with the class `hds-dropdown-menu__item--danger`. To pick a form value use `hds-select-input`, and for site navigation use plain links.',
      },
    },
  },
  argTypes: {
    label: {
      control: "text",
      description:
        "Storybook-only: text of the trigger. It also names the menu.",
    },
    disabled: {
      control: "boolean",
      description: "Storybook-only: disables the trigger.",
    },
    items: {
      control: "object",
      description:
        "Storybook-only: label, link, danger, and disabled state per item.",
    },
  },
} satisfies Meta<DropdownMenuStoryArgs>;

export default meta;
type Story = StoryObj<DropdownMenuStoryArgs>;

export const Playground: Story = {
  args: {
    label: "Manage application",
    disabled: false,
    items: defaultItems,
  },
  render: dropdownMenu,
};

export const States: Story = {
  parameters: {
    docs: {
      description: {
        story:
          "The arrow keys skip a disabled item. Explain nearby why an action is unavailable, because a disabled item cannot say so itself.",
      },
    },
  },
  render: () => `
    <div class="sb-showcase">
      ${dropdownMenu({
        label: "Disabled item",
        items: [
          { label: "Change contact details" },
          { label: "Download a copy", disabled: true },
          { label: "Print" },
        ],
      })}
      ${dropdownMenu({ label: "Disabled trigger", disabled: true })}
    </div>
  `,
};

export const WithIcon: Story = {
  name: "With Icon",
  parameters: {
    docs: {
      description: {
        story:
          "Give every item an icon or none of them, so the labels line up.",
      },
    },
  },
  render: () => `
    <hds-dropdown-menu>
      <hds-button variant="secondary">Bill actions${CHEVRON}</hds-button>
      <div popover>
        <div>
          <button type="button">${DOWNLOAD_ICON}Download</button>
          <button type="button">${PRINT_ICON}Print</button>
          <hr aria-hidden="true">
          <button type="button" class="hds-dropdown-menu__item--danger">${DELETE_ICON}Delete</button>
        </div>
      </div>
    </hds-dropdown-menu>
  `,
};

export const WithDialog: Story = {
  name: "With Dialog",
  parameters: {
    docs: {
      description: {
        story:
          "Confirm a destructive action in an `hds-dialog`. The menu closes first, so focus returns to the trigger when the dialog closes.",
      },
    },
  },
  render: () => `
    <hds-dropdown-menu>
      <hds-button variant="secondary">Manage account${CHEVRON}</hds-button>
      <div popover>
        <div>
          <button type="button">Change password</button>
          <hr aria-hidden="true">
          <button type="button" class="hds-dropdown-menu__item--danger" commandfor="close-account" command="--show-modal">Close account</button>
        </div>
      </div>
    </hds-dropdown-menu>
    <hds-dialog id="close-account" heading="Close your account?">
      <p>You will lose access to your saved applications. This cannot be undone.</p>
      <div slot="actions">
        <hds-button variant="secondary" commandfor="close-account" command="--close" autofocus>Keep account</hds-button>
        <hds-button variant="danger" commandfor="close-account" command="--close" value="close">Close account</hds-button>
      </div>
    </hds-dialog>
  `,
};

export const RightToLeft: Story = {
  name: "Right To Left",
  parameters: {
    docs: {
      description: {
        story:
          "The menu lines up with the start of the trigger in the reading direction.",
      },
    },
  },
  render: () => `
    <div dir="rtl" lang="ar">
      ${dropdownMenu({
        label: "إدارة الطلب",
        items: [
          { label: "عرض الطلب", href: "#application" },
          { label: "تنزيل نسخة" },
          { label: "سحب الطلب", danger: true },
        ],
      })}
    </div>
  `,
};
