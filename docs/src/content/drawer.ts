import type { ComponentDoc } from "./types";

export const drawer: ComponentDoc = {
  slug: "drawer",
  title: "Drawer",
  tag: "hds-drawer",
  summary: "A dialog that slides in from the edge of the screen.",
  intro: [
    {
      type: "demo",
      id: "drawer-default",
      title: "Drawer",
      tall: true,
      html: '<hds-button variant="secondary" commandfor="filters" command="--show-modal">Filter results</hds-button>\n<hds-drawer id="filters" heading="Filter results">\n  <hds-checkbox-input label="Open now"></hds-checkbox-input>\n  <hds-checkbox-input label="Step-free access"></hds-checkbox-input>\n  <hds-checkbox-input label="Parking nearby"></hds-checkbox-input>\n  <div slot="actions">\n    <hds-button commandfor="filters" command="--close" value="apply">Show results</hds-button>\n  </div>\n</hds-drawer>',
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
              title: "Use a drawer for",
              items: [
                "filters, settings, or details that belong to the page behind it",
                "a menu on small screens",
              ],
            },
            {
              tone: "dont",
              title: "Use something else for",
              items: [
                "a question that needs an answer: use a dialog",
                "a long form: use a page",
                "filters that fit on the page: show them",
              ],
            },
          ],
        },
      ],
    },
    {
      id: "side",
      title: "Side",
      blocks: [
        {
          type: "text",
          text: "It opens from the end of the line: the right in English, the left in Arabic. Set `side` to `start` for a site menu, or to `bottom` for something short on a phone.",
        },
        {
          type: "demo",
          id: "drawer-bottom",
          title: "Drawer from the bottom",
          tall: true,
          html: '<hds-button variant="secondary" commandfor="share" command="--show-modal">Share</hds-button>\n<hds-drawer id="share" heading="Share this page" side="bottom">\n  <a href="#email">Send by email</a>\n  <a href="#print">Print</a>\n</hds-drawer>',
        },
      ],
    },
    {
      id: "opening-and-closing",
      title: "Opening and closing",
      blocks: [
        {
          type: "text",
          text: "It is an `hds-dialog` in another place, so the commands `--show-modal`, `--close`, and `--request-close`, the methods, and the events are the same.",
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
            "Escape closes it, and focus goes back to the button that opened it.",
            "With reduced motion it appears without sliding.",
          ],
        },
        {
          type: "heading",
          text: "What you need to do",
        },
        {
          type: "list",
          items: [
            "Always set `heading`.",
            "If choices only count after a button is pressed, say so on the button: “Show results”.",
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
            [
              "`side`",
              "`end`, `start`, `bottom`",
              "`end`",
              "The edge it opens from.",
            ],
            ["`close-label`", "Text", "`Close`", "Names the close button."],
            [
              "`closedby`",
              "`any`, `closerequest`, `none`",
              "Escape and the close button",
              "`any` also closes on a press outside.",
            ],
            [
              "`aria-label`",
              "Text",
              "None",
              "Names the drawer when it has no heading.",
            ],
          ],
        },
        {
          type: "table",
          caption: "Slots",
          columns: ["Slot", "What goes in it"],
          rows: [
            ["Default", "The content."],
            ["`actions`", "The buttons at the bottom."],
          ],
        },
      ],
    },
  ],
};
