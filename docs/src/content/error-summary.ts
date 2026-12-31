import { ERROR_SUMMARY_HEADING } from "../../../src/components/error-summary/error-summary.constants";
import type { ComponentDoc } from "./types";

export const errorSummary: ComponentDoc = {
  slug: "error-summary",
  title: "Error summary",
  tag: "hds-error-summary",
  summary: "Lists what is wrong with a form and links to each field.",
  intro: [
    {
      type: "demo",
      id: "error-summary-default",
      title: "Error summary in a form",
      wide: true,
      tall: true,
      html: [
        '<form style="display: grid; gap: 1.5rem; justify-items: start">',
        "  <hds-error-summary></hds-error-summary>",
        '  <hds-text-input label="Full name" name="name" autocomplete="name" required></hds-text-input>',
        '  <hds-date-input label="Date of birth" name="birth" autocomplete="bday" required></hds-date-input>',
        '  <hds-button type="submit">Send</hds-button>',
        "</form>",
      ].join("\n"),
    },
    {
      type: "text",
      text: "Send the form empty to see the summary.",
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
              title: "Use an error summary for",
              items: [
                "a form with more than one or two fields",
                "a form that can be taller than the screen",
              ],
            },
            {
              tone: "dont",
              title: "Use something else for",
              items: [
                "a single field, such as a search box: its own error is enough",
                "a problem that is not about an answer, such as a failed payment: use an alert",
              ],
            },
          ],
        },
        {
          type: "text",
          text: "The summary comes on top of the error on each field. It does not replace it.",
        },
      ],
    },
    {
      id: "how-it-works",
      title: "How it works",
      blocks: [
        {
          type: "list",
          items: [
            "Put it at the top of the form. To place it somewhere else, such as above the page heading, set `form` to the `id` of the form.",
            "It is hidden until someone sends the form with errors.",
            "It then lists every field that is wrong, in the order of the form, and takes focus.",
            "Selecting a line moves focus to that field. For radios it is the first one.",
            "It empties itself when the form is sent or reset.",
          ],
        },
        {
          type: "text",
          text: "It works with the fields in this system and with native ones.",
        },
      ],
    },
    {
      id: "messages",
      title: "Messages",
      blocks: [
        {
          type: "text",
          text: "By default each line is the label and the message from the browser, like “Full name: Please fill out this field.” When a field has an `error-message`, the summary shows that text alone, so make it clear without the label: “Enter your full name”.",
        },
        {
          type: "text",
          text: "For errors that only a script can find, set `error-message` on the fields and call `form.reportValidity()`. The summary fills itself again.",
        },
      ],
    },
    {
      id: "server",
      title: "Errors from the server",
      blocks: [
        {
          type: "text",
          text: "When the server sends the page back with errors, write the list yourself. Add `autofocus` so the summary takes focus as the page opens.",
        },
        {
          type: "demo",
          id: "error-summary-server",
          title: "Error summary written by the server",
          wide: true,
          html: [
            "<hds-error-summary>",
            `  <h2>${ERROR_SUMMARY_HEADING}</h2>`,
            "  <ul>",
            '    <li><a href="#birth">Enter your date of birth</a></li>',
            '    <li><a href="#postcode">Enter a postcode, like AA1 1AA</a></li>',
            "  </ul>",
            "</hds-error-summary>",
          ].join("\n"),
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
            "Focus moves to the summary, so screen readers read its heading and nobody has to hunt for the first error.",
            "Each line is a link that names its field. The label stays in view when people follow it.",
          ],
        },
        { type: "heading", text: "What you need to do" },
        {
          type: "list",
          items: [
            "Write your own heading inside to change the text, the language, or the level.",
            "Start the page title with “Error:” when the server sends the page back.",
            "Do not call `checkValidity()` on the form or its fields while people type. It opens the summary and moves focus. To check quietly, use `form.matches(':valid')`.",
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
            [
              "`form`",
              "The `id` of a form",
              "The form around it",
              "Chooses the form to watch.",
            ],
            [
              "`autofocus`",
              "Present or absent",
              "Absent",
              "Takes focus when the page opens, if there are errors inside.",
            ],
          ],
        },
        {
          type: "table",
          caption: "What goes inside",
          columns: ["Element", "What it is for"],
          rows: [
            [
              "A heading",
              `Names the summary. Without one it is an \`h2\` that says “${ERROR_SUMMARY_HEADING}”.`,
            ],
            ["`ul`", "Your own list of links, for errors from the server."],
          ],
        },
      ],
    },
  ],
};
