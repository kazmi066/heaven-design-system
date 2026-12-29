import {
  ariaLabelRow,
  errorBlocks,
  fieldAccessibility,
  formEvents,
  labelRows,
  stateRows,
} from "./fields";
import type { ComponentDoc } from "./types";

export const textareaInput: ComponentDoc = {
  slug: "textarea-input",
  title: "Textarea",
  tag: "hds-textarea-input",
  summary: "Lets people write more than one line.",
  intro: [
    {
      type: "playground",
      id: "textarea-input-playground",
      title: "Textarea",
      tag: "hds-textarea-input",
      wide: true,
      controls: [
        {
          kind: "text",
          name: "label",
          label: "Label",
          value: "What happened?",
          always: true,
        },
        {
          kind: "text",
          name: "hint",
          label: "Hint",
          value: "Do not include bank details.",
          always: true,
        },
        {
          kind: "text",
          name: "error-message",
          label: "Error message",
          value: "",
        },
        { kind: "switch", name: "auto-grow", label: "Auto grow", value: false },
        { kind: "switch", name: "required", label: "Required", value: false },
        { kind: "switch", name: "disabled", label: "Disabled", value: false },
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
              title: "Use a textarea for",
              items: [
                "a description in someone's own words",
                "feedback, comments, and messages",
              ],
            },
            {
              tone: "dont",
              title: "Use something else for",
              items: [
                "a short answer: use a text input",
                "several facts at once: ask for each in its own field",
              ],
            },
          ],
        },
      ],
    },
    {
      id: "size",
      title: "Size",
      blocks: [
        {
          type: "text",
          text: "The size of the box tells people how much to write. Set `rows` to fit the answer you expect. People can still drag the corner to make it taller.",
        },
        {
          type: "demo",
          id: "textarea-input-size",
          title: "Textarea sizes",
          wide: true,
          html: [
            '<hds-textarea-input label="Delivery note" rows="2" name="note"></hds-textarea-input>',
            '<hds-textarea-input label="Why are you appealing?" auto-grow name="reason"></hds-textarea-input>',
          ].join("\n"),
        },
        {
          type: "text",
          text: "With `auto-grow` the box grows as people type, up to 12 lines, then scrolls. Browsers without `field-sizing` show a normal textarea.",
        },
      ],
    },
    {
      id: "character-limit",
      title: "Character limit",
      blocks: [
        {
          type: "text",
          text: "Set `maxlength` when there is a real limit, and add `counter` to show how much room is left. Without the counter, the browser stops typing and does not say why.",
        },
        {
          type: "demo",
          id: "textarea-input-counter",
          title: "Textarea with a counter",
          wide: true,
          html: '<hds-textarea-input label="What happened?" hint="Write up to 200 characters." maxlength="200" counter name="details"></hds-textarea-input>',
        },
        {
          type: "text",
          text: "Most questions need no limit. If people often reach it, raise it.",
        },
      ],
    },
    {
      id: "errors",
      title: "Errors",
      blocks: [
        {
          type: "demo",
          id: "textarea-input-error",
          title: "Textarea with an error",
          wide: true,
          html: '<hds-textarea-input label="What happened?" value="Lost." error-message="Tell us more. Write at least 10 characters."></hds-textarea-input>',
        },
        ...errorBlocks,
      ],
    },
    {
      id: "accessibility",
      title: "Accessibility",
      blocks: [
        {
          type: "list",
          items: [
            ...fieldAccessibility,
            "Screen readers hear the counter with the field, and again when typing pauses. They do not hear it on every key.",
          ],
        },
        { type: "heading", text: "What you need to do" },
        {
          type: "list",
          items: [
            "Give every field a visible `label`.",
            "If you set `maxlength`, add `counter` and say the limit in the hint.",
            "Do not turn off resizing. Some people need a larger box.",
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
            ["`value`", "Text", "Empty", "The starting value."],
            ["`rows`", "A number", "`3`", "Sets the starting height."],
            [
              "`auto-grow`",
              "Present or absent",
              "Absent",
              "Grows with the content, from 3 to 12 lines.",
            ],
            [
              "`counter`",
              "Present or absent",
              "Absent",
              "Shows how many characters are left. Needs `maxlength`.",
            ],
            [
              "`counter-label`",
              "Text",
              "`Characters left`",
              "The text before the number. Set it when you translate.",
            ],
            ...stateRows,
            [
              "`readonly`",
              "Present or absent",
              "Absent",
              "The value can be read, copied, and sent, but not changed.",
            ],
            [
              "`minlength`, `maxlength`, `wrap`, `autocomplete`, `enterkeyhint`, `autocapitalize`, `spellcheck`",
              "As in HTML",
              "None",
              "Passed to the native textarea.",
            ],
            [
              "`placeholder`",
              "Text",
              "None",
              "Shown while the field is empty. Never use it instead of a label.",
            ],
            ariaLabelRow,
          ],
        },
        formEvents,
      ],
    },
  ],
};
