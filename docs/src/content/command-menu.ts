import type { ComponentDoc } from "./types";

export const commandMenu: ComponentDoc = {
  slug: "command-menu",
  title: "Command menu",
  tag: "hds-command-menu",
  summary: "Finds a page or an action by name, from anywhere on the site.",
  intro: [
    {
      type: "demo",
      id: "command-menu-default",
      title: "Command menu",
      tall: true,
      html: '<hds-button variant="secondary" commandfor="menu" command="--show-modal">Search pages and actions</hds-button>\n<hds-command-menu id="menu" heading="Search pages and actions" placeholder="Search pages and actions">\n  <div aria-label="Pages">\n    <a href="#applications">Applications</a>\n    <a href="#payments" data-keywords="invoices bills">Payments</a>\n    <a href="#messages">Messages</a>\n  </div>\n  <div aria-label="Actions">\n    <button type="button">Start an application</button>\n    <button type="button">Change contact details</button>\n  </div>\n</hds-command-menu>',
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
              title: "Use a command menu for",
              items: [
                "a service that people use every day, such as a staff tool",
                "many pages or actions that people know by name",
              ],
            },
            {
              tone: "dont",
              title: "Use something else for",
              items: [
                "the only way to reach a page: keep it in the navigation as well",
                "searching content: use search",
                "a few actions: use a dropdown menu",
              ],
            },
          ],
        },
      ],
    },
    {
      id: "markup",
      title: "What goes inside",
      blocks: [
        {
          type: "text",
          text: "Put links and buttons inside. To group them, wrap each group in an element with an `aria-label`, which is also shown as its title. Links and buttons do what they normally do, and the menu closes first.",
        },
        {
          type: "text",
          text: "Typing looks at the text of each item. Add other words people might use in `data-keywords`.",
        },
      ],
    },
    {
      id: "shortcut",
      title: "Keyboard shortcut",
      blocks: [
        {
          type: "text",
          text: 'Set `shortcut` to a letter to open the menu with Ctrl or Command and that letter. `shortcut="k"` is the usual choice. It replaces what the browser does with those keys, so it is off until you set it. Always keep a visible button too.',
        },
      ],
    },
    {
      id: "accessibility",
      title: "Accessibility",
      blocks: [
        {
          type: "list",
          items: [
            "It is a native modal `dialog` with a combobox and a list inside.",
            "The arrow keys move, Enter chooses, and Escape closes and puts the focus back.",
            "Screen readers hear how many items match as people type.",
          ],
        },
        {
          type: "heading",
          text: "What you need to do",
        },
        {
          type: "list",
          items: [
            "Always set `heading`. It is not shown, but it names the menu and its field.",
            "Give every item its own text. An icon alone cannot be found by typing.",
          ],
        },
      ],
    },
    {
      id: "options",
      title: "Options",
      blocks: [
        {
          type: "table",
          caption: "Attributes",
          columns: ["Attribute", "Values", "Default", "What it does"],
          rows: [
            ["`heading`", "Text", "None", "Names the menu and the field."],
            ["`placeholder`", "Text", "None", "Shown in the empty field."],
            [
              "`shortcut`",
              "A letter",
              "None",
              "Opens it with Ctrl or Command.",
            ],
            [
              "`empty-label`",
              "Text",
              "`No matches`",
              "Shown when nothing matches.",
            ],
            [
              "`results-label`",
              "Text with `{n}`",
              "`Matches: {n}`",
              "Read out as people type.",
            ],
            ["`close-label`", "Text", "`Close`", "Names the close button."],
            [
              "`closedby`",
              "`any`, `closerequest`, `none`",
              "`any`",
              "`closerequest` stops a press outside from closing it.",
            ],
          ],
        },
        {
          type: "text",
          text: "The commands, methods, and events are the same as on `hds-dialog`.",
        },
      ],
    },
  ],
};
