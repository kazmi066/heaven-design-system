import {
  ariaLabelRow,
  errorBlocks,
  fieldAccessibility,
  formEvents,
  labelRows,
  stateRows,
} from "./fields";
import type { ComponentDoc } from "./types";

export const timeInput: ComponentDoc = {
  slug: "time-input",
  title: "Time input",
  tag: "hds-time-input",
  summary: "Asks for a time of day.",
  intro: [
    {
      type: "playground",
      id: "time-input-playground",
      title: "Time input",
      tag: "hds-time-input",
      wide: true,
      attributes: ['min="09:00"', 'max="17:00"', 'value="10:30"'],
      controls: [
        {
          kind: "text",
          name: "label",
          label: "Label",
          value: "Preferred time",
          always: true,
        },
        {
          kind: "text",
          name: "hint",
          label: "Hint",
          value: "We are open from 9am to 5pm.",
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
              title: "Use a time input for",
              items: [
                "a time people choose freely, such as when to call them",
                "a time something happened",
              ],
            },
            {
              tone: "dont",
              title: "Use something else for",
              items: [
                "one of a few free slots: use radios or a select",
                "how long something takes: use a number input",
                "a rough time, such as “in the morning”: use radios",
              ],
            },
          ],
        },
        {
          type: "text",
          text: "People see the 12 or 24 hour clock that their device uses. The value you get is always `HH:MM` on a 24 hour clock, such as `17:30`.",
        },
      ],
    },
    {
      id: "limits",
      title: "Earliest and latest time",
      blocks: [
        {
          type: "text",
          text: "Set `min` and `max` to the times you accept. Say them in the hint as well, because the browser only mentions them after a mistake.",
        },
        {
          type: "demo",
          id: "time-input-night",
          title: "Time input that runs past midnight",
          wide: true,
          html: '<hds-time-input label="Start of your shift" hint="Any time from 10pm to 6am." name="shift" min="22:00" max="06:00" value="23:00"></hds-time-input>',
        },
        {
          type: "text",
          text: "When `min` is later than `max`, the range runs past midnight.",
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
          id: "time-input-error",
          title: "Time input with an error",
          wide: true,
          html: '<hds-time-input label="Preferred time" value="19:00" error-message="Choose a time from 9am to 5pm."></hds-time-input>',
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
            "It is a native time input, so each phone and computer shows the control its users know.",
          ],
        },
        { type: "heading", text: "What you need to do" },
        {
          type: "list",
          items: [
            "Say which time zone you mean if people could be in different ones.",
            "Safari shows a gray example time in an empty field. Mark the field `required` if you need an answer, so nobody takes the example for one.",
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
              "`HH:MM`",
              "None",
              "The starting time. A form reset goes back to it.",
            ],
            ["`min`", "`HH:MM`", "None", "The earliest time allowed."],
            ["`max`", "`HH:MM`", "None", "The latest time allowed."],
            [
              "`step`",
              "Seconds",
              "`60`",
              "Which times are valid. Use `900` for every 15 minutes.",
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
      ],
    },
  ],
};
