import {
  ariaLabelRow,
  fieldAccessibility,
  formEvents,
  labelRows,
  stateRows,
} from "./fields";
import type { ComponentDoc } from "./types";

export const switchInput: ComponentDoc = {
  slug: "switch-input",
  title: "Switch",
  tag: "hds-switch-input",
  summary: "Turns one setting on or off, straight away.",
  intro: [
    {
      type: "playground",
      id: "switch-input-playground",
      title: "Switch",
      tag: "hds-switch-input",
      attributes: ["checked"],
      controls: [
        {
          kind: "text",
          name: "label",
          label: "Label",
          value: "Email updates",
          always: true,
        },
        {
          kind: "text",
          name: "hint",
          label: "Hint",
          value: "We write when your application moves on.",
          always: true,
        },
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
              title: "Use a switch when",
              items: [
                "the change happens as soon as it is pressed",
                "the setting is clearly either on or off",
              ],
            },
            {
              tone: "dont",
              title: "Use something else when",
              items: [
                "people press Save afterwards: use a checkbox",
                "someone has to agree to terms: use a checkbox",
                "the two choices are not on and off: use radios",
              ],
            },
          ],
        },
      ],
    },
    {
      id: "states",
      title: "States",
      blocks: [
        {
          type: "demo",
          id: "switch-input-states",
          title: "Switch states",
          html: [
            '<hds-switch-input label="Off"></hds-switch-input>',
            '<hds-switch-input label="On" checked></hds-switch-input>',
            '<hds-switch-input label="Disabled" disabled></hds-switch-input>',
          ].join("\n"),
        },
        {
          type: "text",
          text: "If saving the change fails, set `checked` back and say so in an alert. A switch that shows the wrong state is worse than none.",
        },
      ],
    },
    {
      id: "wording",
      title: "Wording",
      blocks: [
        {
          type: "list",
          items: [
            "Name the setting, not the action: “Email updates”, not “Turn on email updates”.",
            "Keep the label the same in both states. The switch shows which one it is.",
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
            "Tab moves to the switch and Space turns it on or off.",
            "The switch and its label can be pressed, and the space around them cannot. On touchscreens the row grows to 44px.",
            "Screen readers announce it as a switch that is on or off.",
            "The thumb moves as well as changing color. It moves the other way in right-to-left pages, and jumps without animation when someone asks for reduced motion.",
            ...fieldAccessibility,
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
            ["`value`", "Text", "`on`", "Sent with the form when on."],
            ["`checked`", "Present or absent", "Absent", "On at first."],
            ...stateRows,
            ariaLabelRow,
          ],
        },
        formEvents,
        {
          type: "text",
          text: "Read the current state from the `checked` property. The attribute is only the starting state.",
        },
      ],
    },
  ],
};
