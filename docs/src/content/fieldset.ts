import type { ComponentDoc } from "./types";

const radio = (label: string, name: string, value: string): string =>
  `<hds-radio-input label="${label}" name="${name}" value="${value}"></hds-radio-input>`;

export const fieldset: ComponentDoc = {
  slug: "fieldset",
  title: "Fieldset",
  tag: "hds-fieldset",
  summary: "Groups fields that belong together under one question.",
  intro: [
    {
      type: "playground",
      id: "fieldset-playground",
      title: "Fieldset",
      tag: "hds-fieldset",
      children: [
        radio("Email", "contact", "email"),
        radio("Phone", "contact", "phone"),
        radio("Post", "contact", "post"),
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
          name: "hint",
          label: "Hint",
          value: "We only write about this application.",
          always: true,
        },
        {
          kind: "text",
          name: "error-message",
          label: "Error message",
          value: "",
        },
        { kind: "switch", name: "inline", label: "Inline", value: false },
        { kind: "switch", name: "required", label: "Required", value: false },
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
              title: "Use a fieldset for",
              items: [
                "radios that answer one question",
                "checkboxes people choose from together",
                "fields that make one answer, such as an address",
              ],
            },
            {
              tone: "dont",
              title: "Leave it out for",
              items: [
                "a single field: its own label is enough",
                "a date: use a date input, which has one built in",
                "a whole form: use headings",
              ],
            },
          ],
        },
      ],
    },
    {
      id: "inline",
      title: "Options side by side",
      blocks: [
        {
          type: "text",
          text: "Stack options by default, because a column is easier to scan. Use `inline` for two or three very short ones, such as Yes and No. They still wrap when there is no room.",
        },
        {
          type: "demo",
          id: "fieldset-inline",
          title: "Inline fieldset",
          html: [
            '<hds-fieldset label="Do you own the property?" inline>',
            `  ${radio("Yes", "owner", "yes")}`,
            `  ${radio("No", "owner", "no")}`,
            "</hds-fieldset>",
          ].join("\n"),
        },
      ],
    },
    {
      id: "fields",
      title: "Groups of fields",
      blocks: [
        {
          type: "demo",
          id: "fieldset-address",
          title: "Address",
          wide: true,
          html: [
            '<hds-fieldset label="Your address">',
            '  <hds-text-input label="Street" name="street" autocomplete="street-address"></hds-text-input>',
            '  <hds-text-input label="Town or city" name="town" autocomplete="address-level2"></hds-text-input>',
            '  <hds-text-input label="Postcode" name="postcode" autocomplete="postal-code"></hds-text-input>',
            "</hds-fieldset>",
          ].join("\n"),
        },
      ],
    },
    {
      id: "errors",
      title: "Errors",
      blocks: [
        {
          type: "text",
          text: "When people send a form without choosing one of the `required` radios inside, the fieldset shows the browser's message once for the group. Set `error-message` to show your own, or when something else is wrong with the group. When one field inside is wrong, set the error on that field.",
        },
        {
          type: "demo",
          id: "fieldset-error",
          title: "Fieldset with an error",
          html: [
            '<hds-fieldset label="Which documents can you send?" hint="Choose all that apply." error-message="Choose at least one document." required>',
            '  <hds-checkbox-input label="Passport" name="documents" value="passport"></hds-checkbox-input>',
            '  <hds-checkbox-input label="Driving licence" name="documents" value="licence"></hds-checkbox-input>',
            "</hds-fieldset>",
          ].join("\n"),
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
            "It is a real `fieldset` with a `legend`, so screen readers read the question when people move into the group.",
            "The hint and the error are connected to the group with `aria-describedby`.",
          ],
        },
        { type: "heading", text: "What you need to do" },
        {
          type: "list",
          items: [
            "Keep the label short. Some screen readers repeat it with every option.",
            "Do not put one fieldset inside another.",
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
            ["`label`", "Text", "None", "The question. Always set it."],
            ["`hint`", "Text", "None", "Help shown under the question."],
            [
              "`error-message`",
              "Text",
              "None",
              "Shows an error for the whole group. It does not stop the form.",
            ],
            [
              "`inline`",
              "Present or absent",
              "Absent",
              "Puts the options side by side.",
            ],
            [
              "`required`",
              "Present or absent",
              "Absent",
              "Adds an asterisk to the label. Set `required` on the fields inside as well, so the browser checks them.",
            ],
          ],
        },
        {
          type: "text",
          text: "The fields go inside the element. To turn off a whole group, set `disabled` on each field.",
        },
      ],
    },
  ],
};
