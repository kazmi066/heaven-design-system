import { TOOLTIP_PLACEMENTS } from "../../../src/components/tooltip/tooltip.constants";
import type { ComponentDoc } from "./types";

export const tooltip: ComponentDoc = {
  slug: "tooltip",
  title: "Tooltip",
  tag: "hds-tooltip",
  summary: "Adds a short note to a button or link on hover and focus.",
  intro: [
    {
      type: "playground",
      id: "tooltip-playground",
      title: "Tooltip",
      tag: "hds-tooltip",
      tall: true,
      controls: [
        {
          kind: "text",
          name: "text",
          label: "Text",
          value: "Saved for 30 days",
          always: true,
        },
        {
          kind: "select",
          name: "placement",
          label: "Placement",
          options: TOOLTIP_PLACEMENTS,
          value: "top",
        },
      ],
      children: ['<hds-button variant="soft">Save draft</hds-button>'],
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
              title: "Use a tooltip for",
              items: [
                "a detail people can do without, such as a file size",
                "the name of a button that only shows an icon",
              ],
            },
            {
              tone: "dont",
              title: "Use something else for",
              items: [
                "anything people need: put it on the page",
                "text with links or buttons: use a popover",
                "help with a form field: use the hint of the field",
              ],
            },
          ],
        },
        {
          type: "text",
          text: "Touchscreens never show a tooltip. If someone on a phone would miss something important, use a popover instead.",
        },
      ],
    },
    {
      id: "links",
      title: "On a link",
      blocks: [
        {
          type: "demo",
          id: "tooltip-link",
          title: "Tooltip on a link",
          tall: true,
          html: '<p>Read the <hds-tooltip text="PDF, 2 MB"><a href="#guidance">full guidance</a></hds-tooltip> before you apply.</p>',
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
            "It opens on keyboard focus as well as on hover.",
            "Escape closes it without moving focus. Inside a dialog, the dialog stays open.",
            "It stays open while the pointer is on it, so people who zoom in can read it.",
            "Screen readers read the text after the name of the control. If the two are the same, it is only read once.",
          ],
        },
        { type: "heading", text: "What you need to do" },
        {
          type: "list",
          items: [
            "Put it around a button or a link. Plain text cannot get focus, so keyboard users would never see it.",
            "Give an icon button an `aria-label`. The tooltip does not name it for you.",
            "Keep the text to a few words.",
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
              "`text`",
              "Text",
              "None",
              "The text of the tooltip. Without it, nothing opens.",
            ],
            [
              "`placement`",
              TOOLTIP_PLACEMENTS.map((side) => `\`${side}\``).join(", "),
              "`top`",
              "The side it opens on. It moves to the other side when there is no room.",
            ],
          ],
        },
        {
          type: "text",
          text: "Scripts can call `show()` and `hide()`, and read `open`.",
        },
      ],
    },
  ],
};
