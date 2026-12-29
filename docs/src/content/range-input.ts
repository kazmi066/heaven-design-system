import {
  ariaLabelRow,
  fieldAccessibility,
  formEvents,
  labelRows,
} from "./fields";
import type { ComponentDoc } from "./types";

export const rangeInput: ComponentDoc = {
  slug: "range-input",
  title: "Range",
  tag: "hds-range-input",
  summary: "Lets people pick a rough number by sliding.",
  intro: [
    {
      type: "playground",
      id: "range-input-playground",
      title: "Range",
      tag: "hds-range-input",
      wide: true,
      controls: [
        {
          kind: "text",
          name: "label",
          label: "Label",
          value: "Distance from home",
          always: true,
        },
        { kind: "text", name: "unit", label: "Unit", value: "" },
        { kind: "text", name: "min-label", label: "Lowest label", value: "" },
        { kind: "text", name: "max-label", label: "Highest label", value: "" },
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
              title: "Use a range for",
              items: [
                "a rough value, such as volume or distance",
                "a filter people adjust while they watch the results",
              ],
            },
            {
              tone: "dont",
              title: "Use something else for",
              items: [
                "an exact number, such as an income: use a text input",
                "a few fixed steps: use radios",
              ],
            },
          ],
        },
        {
          type: "text",
          text: "Sliding is hard for people with a tremor and for anyone on a small screen. If the exact value matters, offer a text input as well.",
        },
      ],
    },
    {
      id: "bounds",
      title: "Units and ends",
      blocks: [
        {
          type: "text",
          text: "The current value shows beside the label. Add `unit` to say what it counts, and `min-label` and `max-label` to name the ends.",
        },
        {
          type: "demo",
          id: "range-input-bounds",
          title: "Range with a unit and named ends",
          wide: true,
          html: '<hds-range-input label="Search area" name="distance" min="1" max="50" value="15" unit="km" min-label="1 km" max-label="50 km"></hds-range-input>',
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
          caption: "Keys the range responds to",
          columns: ["Key", "What it does"],
          rows: [
            ["Tab", "Moves focus to the thumb."],
            ["Arrow keys", "Change the value by one `step`."],
            ["Page up and page down", "Change the value by a larger amount."],
            ["Home and End", "Jump to the lowest or highest value."],
          ],
        },
        {
          type: "list",
          items: [
            "Pressing anywhere on the track moves the thumb there, so nobody has to drag.",
            ...fieldAccessibility,
          ],
        },
        { type: "heading", text: "What you need to do" },
        {
          type: "list",
          items: [
            "Set `aria-valuetext` when the number alone does not make sense, such as “Medium” for 2, and update it when the value changes.",
            "Choose a `step` people can land on. A hundred tiny steps are hard to hit.",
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
            ["`value`", "A number", "Halfway", "The starting value."],
            ["`min`", "A number", "`0`", "The lowest value."],
            ["`max`", "A number", "`100`", "The highest value."],
            ["`step`", "A number", "`1`", "The size of each step."],
            ["`unit`", "Text", "None", "Shown after the value."],
            [
              "`min-label`, `max-label`",
              "Text",
              "None",
              "Shown under each end of the track.",
            ],
            [
              "`disabled`",
              "Present or absent",
              "Absent",
              "Turns the range off. A disabled `fieldset` does the same.",
            ],
            [
              "`aria-valuetext`",
              "Text",
              "None",
              "Read out instead of the number.",
            ],
            ariaLabelRow,
          ],
        },
        formEvents,
      ],
    },
  ],
};
