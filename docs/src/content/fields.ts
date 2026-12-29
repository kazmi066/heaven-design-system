import type { Block } from "./types";

/** Text shared by every form field page, so the pages cannot disagree. */

export const labelRows: string[][] = [
  ["`label`", "Text", "None", "The visible label. Always set it."],
  ["`hint`", "Text", "None", "Help shown with the field and read out with it."],
  [
    "`error-message`",
    "Text",
    "None",
    "Marks the field invalid and shows this message. Remove it to clear the error.",
  ],
  ["`name`", "Text", "None", "The name sent with the form."],
];

export const stateRows: string[][] = [
  [
    "`required`",
    "Present or absent",
    "Absent",
    "The form cannot be sent without an answer. Adds an asterisk to the label.",
  ],
  [
    "`disabled`",
    "Present or absent",
    "Absent",
    "Turns the field off and leaves it out of the form. A disabled `fieldset` does the same.",
  ],
];

export const ariaLabelRow: string[] = [
  "`aria-label`",
  "Text",
  "None",
  "Names the field when there is no visible label. Use `label` whenever you can.",
];

export const errorBlocks: Block[] = [
  {
    type: "text",
    text: "The browser checks the field and shows its own message once someone has used the field or tried to send the form. To show your own message, for example after a check on the server, set `error-message`.",
  },
  {
    type: "list",
    items: [
      "Say what went wrong and how to fix it: “Enter a postcode, like AA1 1AA”.",
      "Do not blame the person or say “invalid”.",
      "On a page with several errors, list them in an alert at the top as well.",
    ],
  },
];

export const fieldAccessibility: string[] = [
  "The label is a real `label`, so selecting it moves focus to the control.",
  "The hint and the error are connected with `aria-describedby`, and an error sets `aria-invalid`.",
  "An error shows an icon and text as well as a red border, so it never relies on color.",
];

export const formEvents: Block = {
  type: "text",
  text: "Listen for the normal `input` and `change` events, and read `value` from the element. The field takes part in its form like a native one: it is sent, reset, and checked with it.",
};
