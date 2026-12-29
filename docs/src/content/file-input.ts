import { ariaLabelRow, labelRows, stateRows } from "./fields";
import type { ComponentDoc } from "./types";

export const fileInput: ComponentDoc = {
  slug: "file-input",
  title: "File input",
  tag: "hds-file-input",
  summary: "Lets people send a document or a photo with a form.",
  intro: [
    {
      type: "playground",
      id: "file-input-playground",
      title: "File input",
      tag: "hds-file-input",
      wide: true,
      controls: [
        {
          kind: "text",
          name: "label",
          label: "Label",
          value: "Proof of address",
          always: true,
        },
        {
          kind: "text",
          name: "hint",
          label: "Hint",
          value: "PDF, JPG, or PNG, up to 10MB.",
          always: true,
        },
        {
          kind: "text",
          name: "error-message",
          label: "Error message",
          value: "",
        },
        { kind: "switch", name: "multiple", label: "Multiple", value: false },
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
              title: "Use a file input for",
              items: [
                "proof you cannot check another way",
                "a photo of a problem, such as a broken street light",
              ],
            },
            {
              tone: "dont",
              title: "Use something else for",
              items: [
                "facts people can type: use a text input",
                "a file people download from you: use a link",
              ],
            },
          ],
        },
        {
          type: "text",
          text: "Some people have no scanner or cannot take a photo. Offer another way to send the document, such as by post or in person.",
        },
      ],
    },
    {
      id: "types-and-size",
      title: "File types and size",
      blocks: [
        {
          type: "text",
          text: "Say which files you take, and how large they can be, in the hint. Set `accept` so the file picker offers the right ones first.",
        },
        {
          type: "demo",
          id: "file-input-types",
          title: "File input with a list of types",
          wide: true,
          html: '<hds-file-input label="Photo of the damage" hint="JPG or PNG, up to 10MB." accept=".jpg,.jpeg,.png" name="photo"></hds-file-input>',
        },
        {
          type: "text",
          text: "`accept` is only a hint to the browser. Check the type and the size again on the server.",
        },
      ],
    },
    {
      id: "several-files",
      title: "Several files",
      blocks: [
        {
          type: "text",
          text: "Add `multiple` when people may need to send more than one. The browser shows only how many were chosen, so the field lists their names below. Choosing again replaces the whole set, so say in the hint that people should pick them together.",
        },
        {
          type: "demo",
          id: "file-input-multiple",
          title: "File input for several files",
          wide: true,
          html: '<hds-file-input label="Bank statements" hint="Choose all 3 months together." multiple name="statements"></hds-file-input>',
        },
      ],
    },
    {
      id: "errors",
      title: "Errors",
      blocks: [
        {
          type: "demo",
          id: "file-input-error",
          title: "File input with an error",
          wide: true,
          html: '<hds-file-input label="Proof of address" error-message="Choose a file smaller than 10MB."></hds-file-input>',
        },
        {
          type: "text",
          text: "The browser only checks that a `required` file is there. For anything else, such as the size, set `error-message` yourself.",
        },
        {
          type: "list",
          items: [
            "Say what to do next: “Choose a file smaller than 10MB”, not “Upload failed”.",
            "When a form comes back with an error, the browser drops the chosen file. Keep it on the server, or tell people to choose it again.",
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
            "It is a real file input. Enter or Space opens the picker, and so does selecting the label.",
            "People can drop a file on the field, but never have to.",
            "The button text and “No file chosen” come from the browser, in the browser's own language.",
            "The hint and the error are connected with `aria-describedby`, and an error sets `aria-invalid`.",
            "An error shows an icon and text as well as a red border, so it never relies on color.",
          ],
        },
        { type: "heading", text: "What you need to do" },
        {
          type: "list",
          items: [
            "Give every field a visible `label` that names the document.",
            "Do not start the upload as soon as a file is chosen. Let people check it and then send the form.",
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
              "`accept`",
              "File endings or types, separated by commas",
              "None",
              "Sets which files the picker offers.",
            ],
            [
              "`multiple`",
              "Present or absent",
              "Absent",
              "Lets people choose more than one file.",
            ],
            ...stateRows,
            ariaLabelRow,
          ],
        },
        {
          type: "text",
          text: 'Listen for the normal `change` event, and read the files from `files`. The field takes part in its form like a native one, so the form needs `method="post"` and `enctype="multipart/form-data"`.',
        },
      ],
    },
  ],
};
