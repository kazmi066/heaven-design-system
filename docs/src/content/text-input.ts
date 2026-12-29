import { TEXT_INPUT_TYPES } from "../../../src/components/text-input/text-input.constants";
import {
  ariaLabelRow,
  errorBlocks,
  fieldAccessibility,
  formEvents,
  labelRows,
  stateRows,
} from "./fields";
import type { ComponentDoc } from "./types";

export const textInput: ComponentDoc = {
  slug: "text-input",
  title: "Text input",
  tag: "hds-text-input",
  summary: "Lets people type a short answer on one line.",
  intro: [
    {
      type: "playground",
      id: "text-input-playground",
      title: "Text input",
      tag: "hds-text-input",
      wide: true,
      controls: [
        {
          kind: "text",
          name: "label",
          label: "Label",
          value: "Email address",
          always: true,
        },
        {
          kind: "text",
          name: "hint",
          label: "Hint",
          value: "We only use this to send your receipt.",
          always: true,
        },
        {
          kind: "select",
          name: "type",
          label: "Type",
          options: TEXT_INPUT_TYPES,
          value: "text",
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
              title: "Use a text input for",
              items: [
                "names, email addresses, and phone numbers",
                "reference numbers and postcodes",
                "passwords and short searches",
              ],
            },
            {
              tone: "dont",
              title: "Use something else for",
              items: [
                "more than one line: use a textarea",
                "a fixed set of answers: use radios or a select",
                "a yes or no answer: use a checkbox",
              ],
            },
          ],
        },
      ],
    },
    {
      id: "types",
      title: "Types",
      blocks: [
        {
          type: "text",
          text: "Set `type` to match the answer. Phones then show the right keyboard and the browser checks the format. Add `autocomplete` for anything about the person, so they do not have to type it again.",
        },
        {
          type: "demo",
          id: "text-input-types",
          title: "Input types",
          wide: true,
          html: [
            '<hds-text-input label="Email address" type="email" name="email" autocomplete="email"></hds-text-input>',
            '<hds-text-input label="Phone number" type="tel" name="phone" autocomplete="tel"></hds-text-input>',
            '<hds-text-input label="Password" type="password" name="password" autocomplete="current-password"></hds-text-input>',
          ].join("\n"),
        },
        {
          type: "text",
          text: "A password field comes with a Show button, so people can check what they typed.",
        },
      ],
    },
    {
      id: "hints",
      title: "Hints and prefixes",
      blocks: [
        {
          type: "text",
          text: "Put the format or the reason for asking in `hint`. Do not put it in `placeholder`, which disappears as soon as someone types.",
        },
        {
          type: "demo",
          id: "text-input-hints",
          title: "Hint and prefix",
          wide: true,
          html: [
            '<hds-text-input label="Permit number" hint="You can find this on your letter. It starts with PP." name="permit"></hds-text-input>',
            '<hds-text-input label="Amount in pounds" inputmode="decimal" name="amount">',
            '  <span slot="start" aria-hidden="true">£</span>',
            "</hds-text-input>",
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
          id: "text-input-error",
          title: "Text input with an error",
          wide: true,
          html: '<hds-text-input label="Email address" type="email" value="sam@example" error-message="Enter an email address, like name@example.com"></hds-text-input>',
        },
        ...errorBlocks,
      ],
    },
    {
      id: "accessibility",
      title: "Accessibility",
      blocks: [
        { type: "list", items: fieldAccessibility },
        { type: "heading", text: "What you need to do" },
        {
          type: "list",
          items: [
            "Give every field a visible `label`.",
            "Set `autocomplete` on fields about the person. WCAG 1.3.5 requires it.",
            "Say what a prefix means in the label or hint, and hide the prefix itself with `aria-hidden`.",
            "Prefer `readonly` to `disabled` when people still need to read or copy the value.",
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
            [
              "`type`",
              TEXT_INPUT_TYPES.map((type) => `\`${type}\``).join(", "),
              "`text`",
              "Sets the keyboard and the format check.",
            ],
            ...stateRows,
            [
              "`readonly`",
              "Present or absent",
              "Absent",
              "The value can be read, copied, and sent, but not changed.",
            ],
            [
              "`auto-size`",
              "Present or absent",
              "Absent",
              "The field grows with its content instead of filling the row.",
            ],
            [
              "`autocomplete`, `inputmode`, `enterkeyhint`, `autocapitalize`, `spellcheck`",
              "As in HTML",
              "None",
              "Passed to the native input.",
            ],
            [
              "`minlength`, `maxlength`, `pattern`",
              "As in HTML",
              "None",
              "Limits the browser checks.",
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
        {
          type: "table",
          caption: "Slots",
          columns: ["Slot", "What goes in it"],
          rows: [
            ["`start`", "A prefix or icon before the text."],
            ["`end`", "A suffix or icon after the text."],
          ],
        },
        formEvents,
      ],
    },
  ],
};
