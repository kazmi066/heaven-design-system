import {
  ariaLabelRow,
  errorBlocks,
  fieldAccessibility,
  formEvents,
  labelRows,
  stateRows,
} from "./fields";
import type { ComponentDoc } from "./types";

export const checkboxInput: ComponentDoc = {
  slug: "checkbox-input",
  title: "Checkbox",
  tag: "hds-checkbox-input",
  summary: "Lets people agree to something or pick any number of options.",
  intro: [
    {
      type: "playground",
      id: "checkbox-input-playground",
      title: "Checkbox",
      tag: "hds-checkbox-input",
      attributes: ["checked"],
      controls: [
        {
          kind: "text",
          name: "label",
          label: "Label",
          value: "Send me a copy by email",
          always: true,
        },
        { kind: "text", name: "hint", label: "Hint", value: "" },
        {
          kind: "text",
          name: "error-message",
          label: "Error message",
          value: "",
        },
        {
          kind: "switch",
          name: "indeterminate",
          label: "Partly selected",
          value: false,
        },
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
              title: "Use checkboxes to",
              items: [
                "pick none, one, or several options",
                "agree to a statement before sending a form",
              ],
            },
            {
              tone: "dont",
              title: "Use something else to",
              items: [
                "pick exactly one option: use radios",
                "turn a setting on straight away: use a switch",
              ],
            },
          ],
        },
      ],
    },
    {
      id: "groups",
      title: "Groups",
      blocks: [
        {
          type: "text",
          text: "Put related checkboxes in a `fieldset` with a `legend` that asks the question. Screen readers read the legend with the options.",
        },
        {
          type: "demo",
          id: "checkbox-input-group",
          title: "Group of checkboxes",
          html: [
            '<fieldset style="display: grid; gap: 0.75rem">',
            "  <legend>What do you need help with?</legend>",
            '  <hds-checkbox-input label="Rent" name="help" value="rent"></hds-checkbox-input>',
            '  <hds-checkbox-input label="Council tax" name="help" value="tax" checked></hds-checkbox-input>',
            '  <hds-checkbox-input label="Moving home" name="help" value="moving"></hds-checkbox-input>',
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
          id: "checkbox-input-states",
          title: "Checkbox states",
          html: [
            '<hds-checkbox-input label="Not selected"></hds-checkbox-input>',
            '<hds-checkbox-input label="Selected" checked></hds-checkbox-input>',
            '<hds-checkbox-input label="Partly selected" indeterminate></hds-checkbox-input>',
            '<hds-checkbox-input label="Disabled" disabled></hds-checkbox-input>',
          ].join("\n"),
        },
        {
          type: "text",
          text: "Use `indeterminate` on a “select all” checkbox when only some of its options are selected. It changes how the box looks and is read out, not what the form sends.",
        },
      ],
    },
    {
      id: "errors",
      title: "Errors",
      blocks: [
        {
          type: "demo",
          id: "checkbox-input-error",
          title: "Checkbox with an error",
          html: '<hds-checkbox-input label="I confirm that my answers are correct" required error-message="Confirm that your answers are correct"></hds-checkbox-input>',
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
            "Tab moves to the checkbox and Space selects or clears it.",
            "The label is part of the target, and the space around it is not. On touchscreens the row grows to 44px, so it is easy to tap.",
            ...fieldAccessibility,
          ],
        },
        { type: "heading", text: "What you need to do" },
        {
          type: "list",
          items: [
            "Write labels as a positive statement: “Send me updates”, not “Do not send me updates”.",
            "Never select a consent checkbox in advance.",
            "Wrap a group in a `fieldset` with a `legend`.",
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
              "`indeterminate`",
              "Present or absent",
              "Absent",
              "Shows the partly selected state.",
            ],
            ...stateRows,
            ariaLabelRow,
          ],
        },
        formEvents,
        {
          type: "text",
          text: "Read the current state from the `checked` property. The attribute is only the starting state, as in HTML.",
        },
      ],
    },
  ],
};
