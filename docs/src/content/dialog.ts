import type { ComponentDoc } from "./types";

export const dialog: ComponentDoc = {
  slug: "dialog",
  title: "Dialog",
  tag: "hds-dialog",
  summary: "Asks for a decision before people carry on.",
  intro: [
    {
      type: "demo",
      id: "dialog-confirmation",
      title: "Confirmation dialog",
      tall: true,
      html: [
        '<hds-button variant="danger" commandfor="delete-dialog" command="--show-modal">Delete application</hds-button>',
        '<hds-dialog id="delete-dialog" heading="Delete this application?">',
        "  <p>Your answers will be removed. This cannot be undone.</p>",
        '  <div slot="actions">',
        '    <hds-button variant="secondary" commandfor="delete-dialog" command="--close" value="keep" autofocus>Keep application</hds-button>',
        '    <hds-button variant="danger" commandfor="delete-dialog" command="--close" value="delete">Delete application</hds-button>',
        "  </div>",
        "</hds-dialog>",
      ].join("\n"),
    },
  ],
  sections: [
    {
      id: "when-to-use",
      title: "When to use it",
      blocks: [
        {
          type: "text",
          text: "A dialog stops everything else on the page. Use one only when that is worth it.",
        },
        {
          type: "compare",
          columns: [
            {
              tone: "do",
              title: "Use a dialog to",
              items: [
                "confirm something that cannot be undone",
                "ask one short question about the current page",
              ],
            },
            {
              tone: "dont",
              title: "Use something else to",
              items: [
                "give news: use an alert",
                "fill in a long form: use a page",
                "show a few actions: use a dropdown menu",
                "announce something as the page loads: put it on the page",
              ],
            },
          ],
        },
      ],
    },
    {
      id: "opening-and-closing",
      title: "Opening and closing",
      blocks: [
        {
          type: "text",
          text: "Point a button at the dialog with `commandfor` and set `command` to what it should do. No script is needed.",
        },
        {
          type: "table",
          caption: "Commands",
          columns: ["Command", "What it does"],
          rows: [
            ["`--show-modal`", "Opens the dialog."],
            [
              "`--close`",
              "Closes it. The button's `value` becomes `returnValue`.",
            ],
            [
              "`--request-close`",
              "Asks to close, so a `cancel` listener can refuse.",
            ],
          ],
        },
        {
          type: "text",
          text: "To act on the answer, listen for `close` and read `returnValue`. It is empty when someone presses Escape or the close button, so treat empty as “no”.",
        },
      ],
    },
    {
      id: "wording",
      title: "Wording",
      blocks: [
        {
          type: "list",
          items: [
            "Ask the question in `heading`: “Delete this application?”.",
            "Say what will happen in one or two sentences.",
            "Repeat the verb on the buttons: “Delete application” and “Keep application”, not “Yes” and “No”.",
          ],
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
            "It is a native modal `dialog`. The rest of the page cannot be reached until it closes.",
            "Escape closes it, unless `closedby` is `none`.",
            "Focus goes back to the button that opened it.",
          ],
        },
        { type: "heading", text: "What you need to do" },
        {
          type: "list",
          items: [
            "Always set `heading`. It names the dialog for screen readers.",
            "Put `autofocus` on the first field, or on the safe choice when the other one destroys something.",
            "Open it only when someone presses something.",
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
            ["`heading`", "Text", "None", "The title and the name."],
            ["`close-label`", "Text", "`Close`", "Names the close button."],
            [
              "`closedby`",
              "`any`, `closerequest`, `none`",
              "Escape and the close button",
              "`any` also closes on a press outside. `none` leaves it to your buttons.",
            ],
            [
              "`aria-label`",
              "Text",
              "None",
              "Names the dialog when it has no heading.",
            ],
          ],
        },
        {
          type: "table",
          caption: "Slots",
          columns: ["Slot", "What goes in it"],
          rows: [
            ["Default", "The message or a short form."],
            ["`actions`", "The buttons."],
          ],
        },
        {
          type: "text",
          text: "From a script, call `showModal()`, `close(value)`, or `requestClose(value)`, and read `open` and `returnValue`. The `close` and `cancel` events work as they do on a native `dialog`.",
        },
      ],
    },
  ],
};
