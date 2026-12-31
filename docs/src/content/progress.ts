import type { ComponentDoc } from "./types";

export const progress: ComponentDoc = {
  slug: "progress",
  title: "Progress",
  tag: "hds-progress",
  summary: "Shows how far along a task is, such as an upload.",
  intro: [
    {
      type: "playground",
      id: "progress-playground",
      title: "Progress",
      tag: "hds-progress",
      wide: true,
      controls: [
        {
          kind: "text",
          name: "label",
          label: "Label",
          value: "Uploading passport.pdf",
          always: true,
        },
        {
          kind: "text",
          name: "value",
          label: "Value",
          value: "60",
          always: true,
        },
        { kind: "text", name: "value-text", label: "Value text", value: "" },
      ],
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
              title: "Use progress for",
              items: [
                "a file that is being uploaded",
                "work that takes more than a few seconds",
              ],
            },
            {
              tone: "dont",
              title: "Use something else for",
              items: [
                "the pages of a form: use steps",
                "a button that is busy for a moment: use its `loading` state",
                "a figure that is not a task, such as a score: write it as text",
              ],
            },
          ],
        },
      ],
    },
    {
      id: "value",
      title: "Showing the value",
      blocks: [
        {
          type: "text",
          text: "The bar shows a percentage. Use `max` and `value-text` when a count says more.",
        },
        {
          type: "demo",
          id: "progress-count",
          title: "Progress with a count",
          wide: true,
          html: '<hds-progress label="Uploading documents" value="3" max="8" value-text="3 of 8 files"></hds-progress>',
        },
      ],
    },
    {
      id: "unknown",
      title: "When you do not know how long",
      blocks: [
        {
          type: "text",
          text: "Leave out `value` and the bar keeps moving. Set a value as soon as you have one, because a bar that only moves tells people little.",
        },
        {
          type: "demo",
          id: "progress-unknown",
          title: "Progress without a value",
          wide: true,
          html: '<hds-progress label="Checking your file" value-text="This can take a minute"></hds-progress>',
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
            "It is a real `progress` element with a real `label`.",
            "Screen readers read `value-text` instead of the percentage when you set it.",
            "The moving bar slows down for people who ask for less motion.",
          ],
        },
        { type: "heading", text: "What you need to do" },
        {
          type: "list",
          items: [
            'Say when the task is done in an element with `role="status"`, because the bar does not announce it.',
            "Do not move focus to the bar.",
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
              "`label`",
              "Text",
              "None",
              "Says what is going on. Always set it.",
            ],
            [
              "`value`",
              "A number from 0 to `max`",
              "None",
              "How much is done. Without it the bar keeps moving.",
            ],
            ["`max`", "A number", "`100`", "The value when all is done."],
            [
              "`value-text`",
              "Text",
              "The percentage",
              "Shown and read out instead of the percentage.",
            ],
          ],
        },
      ],
    },
  ],
};
