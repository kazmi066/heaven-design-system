import type { ComponentDoc } from "./types";

export const segmentedControl: ComponentDoc = {
  slug: "segmented-control",
  title: "Segmented control",
  tag: "hds-segmented-control",
  summary: "Two to five short choices side by side, with one always chosen.",
  intro: [
    {
      type: "demo",
      id: "segmented-control-default",
      title: "Segmented control",
      html: '<hds-segmented-control aria-label="View">\n  <label><input type="radio" name="view" value="list" checked>List</label>\n  <label><input type="radio" name="view" value="map">Map</label>\n  <label><input type="radio" name="view" value="calendar">Calendar</label>\n</hds-segmented-control>',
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
              title: "Use a segmented control to",
              items: [
                "switch how the same content is shown",
                "pick one of a few very short options",
              ],
            },
            {
              tone: "dont",
              title: "Use something else to",
              items: [
                "move between different content: use tabs",
                "turn one thing on or off: use a switch",
                "ask a question with longer answers: use radios",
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
          text: "Write native radios, each inside its `label`, and give them the same `name`. Check one at the start. The arrow keys, forms, and resets then work as they do for any radios.",
        },
      ],
    },
    {
      id: "in-a-form",
      title: "In a form",
      blocks: [
        {
          type: "text",
          text: "Put it in a fieldset to give the group a visible label. Leave out `aria-label` then, because the fieldset already names it.",
        },
        {
          type: "demo",
          id: "segmented-control-fieldset",
          title: "Segmented control in a fieldset",
          wide: true,
          html: '<hds-fieldset label="How often should we write to you?">\n  <hds-segmented-control>\n    <label><input type="radio" name="often" value="week" checked>Weekly</label>\n    <label><input type="radio" name="often" value="month">Monthly</label>\n  </hds-segmented-control>\n</hds-fieldset>',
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
            "Screen readers hear a group of radios, how many there are, and which one is chosen.",
            "Tab reaches the group once. The arrow keys change the choice.",
          ],
        },
        {
          type: "heading",
          text: "What you need to do",
        },
        {
          type: "list",
          items: [
            "Name the group with `aria-label` or a fieldset.",
            "Keep each label to one or two words, so they fit on a phone with large text.",
            "A change takes effect at once, so do not move people to another page.",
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
            [
              "`aria-label`",
              "Text",
              "None",
              "Names the group when there is no fieldset.",
            ],
          ],
        },
        {
          type: "text",
          text: "Everything else is set on the radios: `name`, `value`, `checked`, and `disabled`. Listen for `change` on the element to hear about a new choice.",
        },
      ],
    },
  ],
};
