import { ariaLabelRow, fieldAccessibility, labelRows } from "./fields";
import type { ComponentDoc } from "./types";

export const radioInput: ComponentDoc = {
  slug: "radio-input",
  title: "Radio",
  tag: "hds-radio-input",
  summary: "Lets people pick exactly one option from a short list.",
  intro: [
    {
      type: "demo",
      id: "radio-input-group",
      title: "Group of radios",
      html: [
        '<fieldset style="display: grid; gap: 0.75rem">',
        "  <legend>How do you want to get your permit?</legend>",
        '  <hds-radio-input label="By email, today" name="delivery" value="email" checked></hds-radio-input>',
        '  <hds-radio-input label="By post, 3 to 5 days" name="delivery" value="post"></hds-radio-input>',
        '  <hds-radio-input label="Pick it up at the office" name="delivery" value="office"></hds-radio-input>',
        "</fieldset>",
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
              title: "Use radios for",
              items: [
                "one answer from about two to seven options",
                "options people should compare before they choose",
              ],
            },
            {
              tone: "dont",
              title: "Use something else for",
              items: [
                "more than one answer: use checkboxes",
                "a long list people know: use a select",
                "a setting that is on or off: use a switch",
              ],
            },
          ],
        },
      ],
    },
    {
      id: "groups",
      title: "Building a group",
      blocks: [
        {
          type: "list",
          items: [
            "Give every option the same `name` and its own `value`.",
            "Put them in a `fieldset` with a `legend` that asks the question.",
            "Stack them, one per line, with about 12px between them.",
          ],
        },
        {
          type: "text",
          text: "Mark one option `checked` when there is a sensible default. When a guess could lead to a wrong answer, start with nothing selected and make the group `required`.",
        },
        {
          type: "demo",
          id: "radio-input-hints",
          title: "Radios with hints",
          html: [
            '<fieldset style="display: grid; gap: 0.75rem">',
            "  <legend>How long do you need the permit for?</legend>",
            '  <hds-radio-input label="6 months" hint="£45" name="length" value="6" required></hds-radio-input>',
            '  <hds-radio-input label="12 months" hint="£80" name="length" value="12" required></hds-radio-input>',
            "</fieldset>",
          ].join("\n"),
        },
      ],
    },
    {
      id: "states",
      title: "States",
      blocks: [
        {
          type: "demo",
          id: "radio-input-states",
          title: "Radio states",
          html: [
            '<hds-radio-input label="Selected" name="states" checked></hds-radio-input>',
            '<hds-radio-input label="Not selected" name="states"></hds-radio-input>',
            '<hds-radio-input label="Disabled" name="states" disabled></hds-radio-input>',
          ].join("\n"),
        },
        {
          type: "text",
          text: "If an option is not available, leave it out or say why next to it. A disabled option cannot explain itself.",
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
          caption: "Keys a group of radios responds to",
          columns: ["Key", "What it does"],
          rows: [
            ["Tab", "Moves to the selected option, or into the group."],
            [
              "Arrow keys",
              "Move to the next or previous option and select it.",
            ],
            ["Space", "Selects the focused option."],
          ],
        },
        { type: "list", items: fieldAccessibility },
        { type: "heading", text: "What you need to do" },
        {
          type: "list",
          items: [
            "Always use a `fieldset` and `legend`. Without them, people hear the options but not the question.",
            "Do not change the page as soon as an option is selected. Arrow keys select every option they pass.",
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
            ...labelRows,
            ["`value`", "Text", "`on`", "Sent with the form when selected."],
            ["`checked`", "Present or absent", "Absent", "Selected at first."],
            [
              "`required`",
              "Present or absent",
              "Absent",
              "One option in the group must be selected.",
            ],
            [
              "`disabled`",
              "Present or absent",
              "Absent",
              "Turns the option off. A disabled `fieldset` does the same.",
            ],
            ariaLabelRow,
          ],
        },
        {
          type: "text",
          text: "Listen for `change` on each radio or on the `fieldset`. The native input sits in the page rather than in a shadow root, so the browser groups radios by `name` and sends them with the form.",
        },
      ],
    },
  ],
};
