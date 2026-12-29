import {
  ariaLabelRow,
  errorBlocks,
  fieldAccessibility,
  formEvents,
  labelRows,
  stateRows,
} from "./fields";
import type { ComponentDoc } from "./types";

export const selectInput: ComponentDoc = {
  slug: "select-input",
  title: "Select",
  tag: "hds-select-input",
  summary: "Lets people pick one option from a long list.",
  intro: [
    {
      type: "playground",
      id: "select-input-playground",
      title: "Select",
      tag: "hds-select-input",
      wide: true,
      tall: true,
      children: [
        '<option value="email">Email</option>',
        '<option value="phone">Phone</option>',
        '<option value="post">Post</option>',
      ],
      controls: [
        {
          kind: "text",
          name: "label",
          label: "Label",
          value: "How should we contact you?",
          always: true,
        },
        {
          kind: "text",
          name: "placeholder",
          label: "Placeholder",
          value: "Choose one",
          always: true,
        },
        {
          kind: "text",
          name: "error-message",
          label: "Error message",
          value: "",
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
          type: "text",
          text: "A select hides its options, so people have to open it to see what they can choose. Reach for it last, when there are too many options to show at once.",
        },
        {
          type: "compare",
          columns: [
            {
              tone: "do",
              title: "Use a select for",
              items: [
                "more than about seven options that people know",
                "sorting or filtering in a toolbar",
              ],
            },
            {
              tone: "dont",
              title: "Use something else for",
              items: [
                "a few options: use radios",
                "more than one answer: use checkboxes",
                "a list of actions: use a dropdown menu",
                "an answer people can type faster, such as a birth year: use a text input",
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
          text: "Write the options as normal `option` elements. Use `optgroup` to group a long list and `hr` to divide it.",
        },
        {
          type: "demo",
          id: "select-input-groups",
          title: "Grouped options",
          wide: true,
          tall: true,
          html: [
            '<hds-select-input label="Office" name="office" placeholder="Choose an office">',
            '  <optgroup label="North">',
            '    <option value="leeds">Leeds</option>',
            '    <option value="york">York</option>',
            "  </optgroup>",
            '  <optgroup label="South">',
            '    <option value="bristol">Bristol</option>',
            '    <option value="exeter">Exeter</option>',
            "  </optgroup>",
            "</hds-select-input>",
          ].join("\n"),
        },
      ],
    },
    {
      id: "errors",
      title: "Errors",
      blocks: [
        {
          type: "demo",
          id: "select-input-error",
          title: "Select with an error",
          wide: true,
          html: [
            '<hds-select-input label="Country" placeholder="Choose a country" error-message="Choose the country you live in">',
            '  <option value="wales">Wales</option>',
            '  <option value="scotland">Scotland</option>',
            "</hds-select-input>",
          ].join("\n"),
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
            "It is a native `select`, so phones show their own picker and screen readers handle it as usual.",
            ...fieldAccessibility,
          ],
        },
        { type: "heading", text: "Keyboard" },
        {
          type: "table",
          caption: "Keys the select responds to",
          columns: ["Key", "What it does"],
          rows: [
            ["Tab", "Moves focus to the select."],
            ["Space", "Opens the list."],
            ["Up and down arrows", "Move through the options."],
            ["Letters", "Jump to the next option that starts with them."],
            ["Enter", "Picks the option and closes the list."],
            ["Escape", "Closes the list without changing the answer."],
          ],
        },
        {
          type: "text",
          text: "Exact keys follow the browser and operating system, as they do for any native select.",
        },
        { type: "heading", text: "What you need to do" },
        {
          type: "list",
          items: [
            "Give every select a visible `label`. The placeholder is not a label.",
            "Put the options in an order people expect, such as alphabetical.",
            "Do not send the form or change page as soon as someone picks an option.",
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
              "An option value",
              "None",
              "The option picked at first.",
            ],
            [
              "`placeholder`",
              "Text",
              "None",
              "Shown until someone chooses an option.",
            ],
            ...stateRows,
            [
              "`autocomplete`",
              "As in HTML",
              "None",
              "Passed to the native select.",
            ],
            ariaLabelRow,
          ],
        },
        formEvents,
        {
          type: "text",
          text: "The styled list needs a browser with customizable selects. Other browsers, and touch devices, show their own list. The options and the value are the same.",
        },
      ],
    },
  ],
};
