import type { ComponentDoc } from "./types";

export const dropdownMenu: ComponentDoc = {
  slug: "dropdown-menu",
  title: "Dropdown menu",
  tag: "hds-dropdown-menu",
  summary: "Keeps a short list of actions behind one button.",
  intro: [
    {
      type: "demo",
      id: "dropdown-menu-default",
      title: "Dropdown menu",
      tall: true,
      html: [
        "<hds-dropdown-menu>",
        '  <hds-button variant="secondary">Manage application<span class="hds-dropdown-menu__chevron" slot="end"></span></hds-button>',
        "  <div popover>",
        "    <div>",
        '      <a href="#application">View application</a>',
        '      <button type="button">Change contact details</button>',
        '      <button type="button">Download a copy</button>',
        '      <hr aria-hidden="true">',
        '      <button type="button" class="hds-dropdown-menu__item--danger">Withdraw application</button>',
        "    </div>",
        "  </div>",
        "</hds-dropdown-menu>",
      ].join("\n"),
    },
  ],
  sections: [
    {
      id: "when-to-use",
      title: "When to use it",
      blocks: [
        {
          type: "compare",
          columns: [
            {
              tone: "do",
              title: "Use a dropdown menu for",
              items: [
                "several actions on one thing, such as a row in a table",
                "actions people use less often than the main one",
              ],
            },
            {
              tone: "dont",
              title: "Use something else for",
              items: [
                "one or two actions: show the buttons",
                "picking an answer in a form: use a select",
                "site navigation: use links",
              ],
            },
          ],
        },
      ],
    },
    {
      id: "markup",
      title: "Markup",
      blocks: [
        {
          type: "list",
          items: [
            "Write the button first, then a `popover` with one `div` of items in it.",
            "Use a `button` for something that happens here and an `a` for something that opens a page.",
            "Add the chevron to the button, so people can see that it opens a menu.",
            "Put an action that cannot be undone last, after a line, with the class `hds-dropdown-menu__item--danger`. Ask for confirmation in a dialog.",
          ],
        },
        {
          type: "text",
          text: "The component adds the roles and ids, and keeps the menu on the screen by flipping it at the edges.",
        },
      ],
    },
    {
      id: "accessibility",
      title: "Accessibility",
      blocks: [
        { type: "heading", text: "Keyboard" },
        {
          type: "table",
          caption: "Keys the menu responds to",
          columns: ["Key", "What it does"],
          rows: [
            [
              "Enter, Space, or down arrow",
              "Opens the menu and moves to the first item.",
            ],
            ["Up and down arrows", "Move through the items."],
            ["Home and End", "Move to the first or last item."],
            ["Enter or Space", "Runs the focused item and closes the menu."],
            ["Escape", "Closes the menu and returns to the button."],
            ["Tab", "Closes the menu and moves on."],
          ],
        },
        { type: "heading", text: "What you need to do" },
        {
          type: "list",
          items: [
            "Name the button after the thing the menu acts on. If it only has an icon, add `aria-label`.",
            "Put only links, buttons, and lines in the menu. Fields and headings do not work inside one.",
            "Leave out an action that is not available, or say why next to the menu.",
          ],
        },
      ],
    },
    {
      id: "options",
      title: "Options",
      blocks: [
        {
          type: "text",
          text: "`hds-dropdown-menu` has no attributes of its own. Listen for `click` on each item. Read the `open` property to see if the menu is showing.",
        },
        {
          type: "table",
          caption: "Classes",
          columns: ["Class", "What it does"],
          rows: [
            [
              "`hds-dropdown-menu__chevron`",
              "Draws the arrow in the button and turns it when the menu opens.",
            ],
            [
              "`hds-dropdown-menu__item--danger`",
              "Marks an action that destroys something.",
            ],
          ],
        },
      ],
    },
  ],
};
