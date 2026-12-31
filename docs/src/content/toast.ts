import type { ComponentDoc } from "./types";

export const toast: ComponentDoc = {
  slug: "toast",
  title: "Toast",
  tag: "hds-toast",
  summary: "A short message that appears in the corner after an action.",
  intro: [
    {
      type: "demo",
      id: "toast-default",
      title: "Toast",
      tall: true,
      html: '<hds-button commandfor="messages" command="--show-success" value="Your changes were saved.">Save changes</hds-button>\n<hds-toast id="messages"></hds-toast>',
    },
  ],
  sections: [
    {
      id: "when-to-use",
      title: "When to use it",
      blocks: [
        {
          type: "text",
          text: "People can miss a toast, so it must never be the only place that says something.",
        },
        {
          type: "compare",
          columns: [
            {
              tone: "do",
              title: "Use a toast to",
              items: [
                "confirm a small action on the same page, such as saving",
              ],
            },
            {
              tone: "dont",
              title: "Use something else to",
              items: [
                "report an error or ask for a change: use an alert next to the problem",
                "confirm that a form was sent: use a page",
                "ask a question: use a dialog",
              ],
            },
          ],
        },
      ],
    },
    {
      id: "showing",
      title: "Showing a message",
      blocks: [
        {
          type: "text",
          text: "Put one `hds-toast` near the end of the page and send every message to it. A button can do that without a script: the command picks the variant and `value` is the message.",
        },
        {
          type: "table",
          caption: "Commands",
          columns: ["Command", "What it shows"],
          rows: [
            ["`--show` or `--show-info`", "News."],
            ["`--show-success`", "Something worked."],
            ["`--show-warning`", "Something to look out for."],
            [
              "`--show-danger`",
              "Something failed. Say it on the page as well.",
            ],
          ],
        },
        {
          type: "text",
          text: "From a script, call `show(message, options)`.",
        },
        {
          type: "table",
          caption: "Options for show()",
          columns: ["Option", "Values", "What it does"],
          rows: [
            [
              "`variant`",
              "`info`, `success`, `warning`, `danger`",
              "Sets the color and icon. The default is `info`.",
            ],
            [
              "`duration`",
              "Milliseconds, at least `5000`",
              "Closes the message by itself. Leave it out and the message stays.",
            ],
            [
              "`action`",
              "`{ label, onClick }`",
              "Adds one button, such as “Undo”. A message with an action always stays.",
            ],
          ],
        },
      ],
    },
    {
      id: "timing",
      title: "Timing",
      blocks: [
        {
          type: "list",
          items: [
            "Messages stay until someone closes them. Use `duration` only for frequent messages that do not matter much.",
            "A timed message waits while the pointer or the focus is on any message, or while the tab is in the background.",
            "Messages that arrive while a dialog is open wait until it closes.",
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
            "Messages are read out without moving the focus.",
            "They sit in a named region, so screen reader users can find them again.",
            "Closing a message moves the focus to the next one, or back to where it was.",
          ],
        },
        {
          type: "heading",
          text: "What you need to do",
        },
        {
          type: "list",
          items: [
            "Keep the message to one sentence.",
            "Offer the same action somewhere else on the page.",
            "Do not show a toast as the page loads or as the focus moves. The two announcements can cancel each other out.",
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
            ["`label`", "Text", "`Notifications`", "Names the region."],
            ["`close-label`", "Text", "`Dismiss`", "Names the close buttons."],
            [
              "`actions-label`",
              "Text",
              "`Actions available`",
              "Read out after a message that has a button.",
            ],
          ],
        },
      ],
    },
  ],
};
