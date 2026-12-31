import {
  ariaLabelRow,
  errorBlocks,
  fieldAccessibility,
  formEvents,
  labelRows,
  stateRows,
} from "./fields";
import type { ComponentDoc } from "./types";

export const combobox: ComponentDoc = {
  slug: "combobox",
  title: "Combobox",
  tag: "hds-combobox",
  summary: "A select people can type in to shorten a long list.",
  intro: [
    {
      type: "demo",
      id: "combobox-default",
      title: "Combobox",
      wide: true,
      tall: true,
      html: '<hds-combobox label="Country of birth" hint="Start typing to shorten the list." name="country">\n  <option value="be">Belgium</option>\n  <option value="ci">Côte d’Ivoire</option>\n  <option value="hr">Croatia</option>\n  <option value="fr">France</option>\n  <option value="de">Germany</option>\n  <option value="ie">Ireland</option>\n  <option value="it">Italy</option>\n  <option value="pl">Poland</option>\n  <option value="pt">Portugal</option>\n  <option value="es">Spain</option>\n  <option value="se">Sweden</option>\n</hds-combobox>',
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
              title: "Use a combobox for",
              items: [
                "a list of more than about 15 options that people know by name, such as countries",
              ],
            },
            {
              tone: "dont",
              title: "Use something else for",
              items: [
                "a short list: use radios or a select",
                "an answer that may not be on the list: use a text input",
                "dates: use a date input",
              ],
            },
          ],
        },
      ],
    },
    {
      id: "markup",
      title: "What goes inside",
      blocks: [
        {
          type: "text",
          text: "Put `option` elements inside, as you would in a `select`. The text is what people see and search. The `value` is what the form sends.",
        },
        {
          type: "list",
          items: [
            "Typing finds the words anywhere in an option, and ignores accents and capitals. “cote” finds “Côte d’Ivoire”.",
            "You can add, remove, or change options at any time.",
            "Groups are not shown. Options inside an `optgroup` join the same list.",
          ],
        },
      ],
    },
    {
      id: "answers",
      title: "Answers that are not on the list",
      blocks: [
        {
          type: "text",
          text: "Only an option from the list counts. If someone types something else and leaves, the field keeps their text, but the form will not send and the field says “Choose an option from the list.” Change that sentence with `invalid-message`.",
        },
        {
          type: "demo",
          id: "combobox-required",
          title: "Required combobox",
          wide: true,
          tall: true,
          html: '<form>\n  <hds-combobox label="Country of birth" name="country" required>\n    <option value="be">Belgium</option>\n    <option value="ci">Côte d’Ivoire</option>\n    <option value="hr">Croatia</option>\n    <option value="fr">France</option>\n    <option value="de">Germany</option>\n    <option value="ie">Ireland</option>\n    <option value="it">Italy</option>\n    <option value="pl">Poland</option>\n    <option value="pt">Portugal</option>\n    <option value="es">Spain</option>\n    <option value="se">Sweden</option>\n  </hds-combobox>\n  <hds-button type="submit">Continue</hds-button>\n</form>',
        },
      ],
    },
    {
      id: "errors",
      title: "Errors",
      blocks: [...errorBlocks],
    },
    {
      id: "accessibility",
      title: "Accessibility",
      blocks: [
        {
          type: "list",
          items: [
            ...fieldAccessibility,
            "The arrow keys move through the list, Enter chooses, and Escape closes the list without closing a dialog around it.",
            "Screen readers hear how many options match as people type.",
          ],
        },
        {
          type: "heading",
          text: "What you need to do",
        },
        {
          type: "list",
          items: [
            "Always set `label`.",
            "Write options the way people would type them, and put common ones first.",
            "If your page is not in English, translate the four messages below.",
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
              "The `value` of an option",
              "None",
              "The option chosen at the start.",
            ],
            [
              "`placeholder`",
              "Text",
              "None",
              "An example. It disappears, so never put instructions in it.",
            ],
            [
              "`autocomplete`",
              "A standard token, such as `country`",
              "`off`",
              "Lets the browser fill in the answer.",
            ],
            ...stateRows,
            [
              "`empty-label`",
              "Text",
              "`No matches`",
              "Shown when nothing matches.",
            ],
            [
              "`results-label`",
              "Text with `{n}`",
              "`Matches: {n}`",
              "Read out as people type.",
            ],
            [
              "`invalid-message`",
              "Text",
              "`Choose an option from the list.`",
              "Shown when the text is not an option.",
            ],
            ariaLabelRow,
          ],
        },
        formEvents,
      ],
    },
  ],
};
