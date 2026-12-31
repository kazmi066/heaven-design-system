import {
  DATE_INPUT_ORDERS,
  DATE_INVALID_MESSAGE,
} from "../../../src/components/date-input/date-input.constants";
import { labelRows, stateRows } from "./fields";
import type { ComponentDoc } from "./types";

export const dateInput: ComponentDoc = {
  slug: "date-input",
  title: "Date input",
  tag: "hds-date-input",
  summary: "Asks for a date people already know, such as a birthday.",
  intro: [
    {
      type: "playground",
      id: "date-input-playground",
      title: "Date input",
      tag: "hds-date-input",
      controls: [
        {
          kind: "text",
          name: "label",
          label: "Label",
          value: "Date of birth",
          always: true,
        },
        {
          kind: "text",
          name: "hint",
          label: "Hint",
          value: "For example, 27 3 1985",
          always: true,
        },
        {
          kind: "select",
          name: "order",
          label: "Order",
          options: DATE_INPUT_ORDERS,
          value: "dmy",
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
          type: "compare",
          columns: [
            {
              tone: "do",
              title: "Use a date input for",
              items: [
                "a date of birth",
                "a date printed on a letter, card, or passport",
              ],
            },
            {
              tone: "dont",
              title: "Use something else for",
              items: [
                "a date people need a calendar to pick, such as an appointment",
                "one of a few dates you offer: use radios",
                "a rough date: use a text input",
              ],
            },
          ],
        },
        {
          type: "text",
          text: "Typing a known date is quicker than finding it in a calendar, most of all when it is decades ago.",
        },
      ],
    },
    {
      id: "order",
      title: "Order and language",
      blocks: [
        {
          type: "text",
          text: "Set `order` to match how dates are written where your service is used. Translate the three small labels with `day-label`, `month-label`, and `year-label`.",
        },
        {
          type: "demo",
          id: "date-input-order",
          title: "Date input in German",
          html: '<hds-date-input label="Geburtsdatum" hint="Zum Beispiel 27 3 1985" day-label="Tag" month-label="Monat" year-label="Jahr" invalid-message="Geben Sie ein gültiges Datum ein." name="birth"></hds-date-input>',
        },
      ],
    },
    {
      id: "errors",
      title: "Errors",
      blocks: [
        {
          type: "text",
          text: "The field checks that the date is complete and on the calendar, so 31 February is an error. It waits until people leave all three fields before it says so. Anything else, such as a date in the past, is for you to check.",
        },
        {
          type: "demo",
          id: "date-input-error",
          title: "Date input with an error",
          html: '<hds-date-input label="Date of birth" value="2031-01-01" error-message="Date of birth must be in the past."></hds-date-input>',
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
            "The three fields sit in a `fieldset`, so screen readers read “Date of birth” and then “Day”.",
            "Each small field has its own visible label, and phones show the number keyboard.",
            "Focus never jumps to the next field by itself, so people can go back and fix a digit.",
            "The hint and the error are connected with `aria-describedby`, and an error sets `aria-invalid`.",
          ],
        },
        { type: "heading", text: "What you need to do" },
        {
          type: "list",
          items: [
            "Give an example in the hint, in the same order as the fields.",
            'Add `autocomplete="bday"` when you ask for the person\'s own date of birth. WCAG 1.3.5 requires it.',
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
              "A date as `YYYY-MM-DD`",
              "Empty",
              "The starting value.",
            ],
            [
              "`order`",
              DATE_INPUT_ORDERS.map((order) => `\`${order}\``).join(", "),
              "`dmy`",
              "Sets the order of day, month, and year.",
            ],
            [
              "`invalid-message`",
              "Text",
              `\`${DATE_INVALID_MESSAGE}\``,
              "Shown when the date is not complete or not real.",
            ],
            [
              "`day-label`, `month-label`, `year-label`",
              "Text",
              "`Day`, `Month`, `Year`",
              "Name the three fields.",
            ],
            [
              "`autocomplete`",
              "`bday`",
              "None",
              "Lets the browser fill in a date of birth.",
            ],
            ...stateRows,
          ],
        },
        {
          type: "text",
          text: "The form gets one value, written as `YYYY-MM-DD`. Read it from `value`, which is empty until the date is real. Listen for the normal `input` and `change` events.",
        },
      ],
    },
  ],
};
