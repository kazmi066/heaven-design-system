import {
  ariaLabelRow,
  errorBlocks,
  fieldAccessibility,
  formEvents,
  labelRows,
  stateRows,
} from "./fields";
import type { ComponentDoc } from "./types";

export const numberInput: ComponentDoc = {
  slug: "number-input",
  title: "Number input",
  tag: "hds-number-input",
  summary: "Asks for an amount people count or adjust.",
  intro: [
    {
      type: "playground",
      id: "number-input-playground",
      title: "Number input",
      tag: "hds-number-input",
      wide: true,
      attributes: ['min="0"', 'max="12"', 'value="2"'],
      controls: [
        {
          kind: "text",
          name: "label",
          label: "Label",
          value: "Number of children",
          always: true,
        },
        {
          kind: "text",
          name: "hint",
          label: "Hint",
          value: "Count everyone under 18.",
          always: true,
        },
        {
          kind: "text",
          name: "error-message",
          label: "Error message",
          value: "",
        },
        { kind: "switch", name: "required", label: "Required", value: false },
        { kind: "switch", name: "readonly", label: "Read only", value: false },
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
              title: "Use a number input for",
              items: [
                "how many people, items, or days",
                "an amount people nudge up or down",
              ],
            },
            {
              tone: "dont",
              title: "Use something else for",
              items: [
                "codes made of digits, such as a phone, card, or reference number: use a text input",
                "a date: use a date input",
                "a rough choice on a scale: use a range",
              ],
            },
          ],
        },
      ],
    },
    {
      id: "limits",
      title: "Limits and steps",
      blocks: [
        {
          type: "text",
          text: "Set `min` and `max` to the values you accept, and `step` to how far each press moves. A button turns off when it reaches its limit. People can still type a number outside the limits, and then they see an error.",
        },
        {
          type: "demo",
          id: "number-input-step",
          title: "Number input that moves in steps",
          wide: true,
          html: '<hds-number-input label="Hours a week" hint="Round to the nearest half hour." name="hours" min="0" max="40" step="0.5" value="7.5"></hds-number-input>',
        },
      ],
    },
    {
      id: "errors",
      title: "Errors",
      blocks: [
        ...errorBlocks,
        {
          type: "demo",
          id: "number-input-error",
          title: "Number input with an error",
          wide: true,
          html: '<hds-number-input label="Number of children" value="40" min="0" error-message="Enter a number from 0 to 12."></hds-number-input>',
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
            ...fieldAccessibility,
            "The arrow keys change the number. The two buttons are left out of the Tab order, because they do the same thing.",
            "A screen reader reads the new number after someone presses a button.",
          ],
        },
        { type: "heading", text: "What you need to do" },
        {
          type: "list",
          items: [
            "Say what to count in the label, and the unit if there is one.",
            "Translate the names of the buttons with `decrease-label` and `increase-label`.",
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
            [
              "`value`",
              "Number",
              "None",
              "The starting number. A form reset goes back to it.",
            ],
            ["`min`", "Number", "None", "The lowest number allowed."],
            ["`max`", "Number", "None", "The highest number allowed."],
            [
              "`step`",
              "Number",
              "`1`",
              "How far each press moves, and which numbers are valid.",
            ],
            [
              "`decrease-label`",
              "Text",
              "`Decrease`",
              "The name of the minus button.",
            ],
            [
              "`increase-label`",
              "Text",
              "`Increase`",
              "The name of the plus button.",
            ],
            [
              "`readonly`",
              "Present or absent",
              "Absent",
              "Shows the value and sends it, but people cannot change it.",
            ],
            ...stateRows,
            ariaLabelRow,
          ],
        },
        formEvents,
        {
          type: "text",
          text: "Read `valueAsNumber` when you want a number instead of text.",
        },
      ],
    },
  ],
};
