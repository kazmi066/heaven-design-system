import type { ComponentDoc } from "./types";

const items: [string, string][] = [
  ["Who can apply?", "Anyone who lives on a street with permits."],
  ["How much does it cost?", "A permit is £45 for 6 months or £80 for a year."],
  ["How long does it take?", "We email most permits on the same day."],
];

const accordion = (attributes: string, open: number) =>
  [
    "<hds-accordion>",
    ...items.flatMap(([title, text], index) => [
      `  <details${attributes}${index === open ? " open" : ""}>`,
      `    <summary>${title}</summary>`,
      `    <p>${text}</p>`,
      "  </details>",
    ]),
    "</hds-accordion>",
  ].join("\n");

export const accordionDoc: ComponentDoc = {
  slug: "accordion",
  title: "Accordion",
  tag: "hds-accordion",
  summary: "Stacks sections that people open when they need them.",
  intro: [
    {
      type: "demo",
      id: "accordion-default",
      title: "Accordion",
      wide: true,
      html: accordion("", 0),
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
              title: "Use an accordion for",
              items: [
                "several questions, when each person needs one or two",
                "extra detail that most people can skip",
              ],
            },
            {
              tone: "dont",
              title: "Use something else for",
              items: [
                "content everyone has to read: show it on the page",
                "one short aside: use a single `details` element",
                "two or three views of one thing: use tabs",
              ],
            },
          ],
        },
      ],
    },
    {
      id: "one-at-a-time",
      title: "One open at a time",
      blocks: [
        {
          type: "text",
          text: "Give the sections the same `name` and opening one closes the others. Avoid this unless space is very tight. People cannot compare two answers, and the page moves under them.",
        },
        {
          type: "demo",
          id: "accordion-exclusive",
          title: "One section open at a time",
          wide: true,
          html: accordion(' name="permit-questions"', -1),
        },
      ],
    },
    {
      id: "accessibility",
      title: "Accessibility",
      blocks: [
        {
          type: "table",
          caption: "Keys the accordion responds to",
          columns: ["Key", "What it does"],
          rows: [
            ["Tab", "Moves to the next section title."],
            ["Enter or Space", "Opens or closes the section."],
          ],
        },
        {
          type: "list",
          items: [
            "Each section is a native `details` element, so it works before the script loads and screen readers say if it is open.",
            "Find in page searches closed sections and opens the one that matches.",
          ],
        },
        { type: "heading", text: "What you need to do" },
        {
          type: "list",
          items: [
            "Put a heading above the accordion, not inside a `summary`. Some screen readers drop headings there.",
            "Write titles that make sense on their own, such as “How much does it cost?”.",
          ],
        },
      ],
    },
    {
      id: "options",
      title: "Options",
      blocks: [
        {
          type: "text",
          text: "`hds-accordion` has no attributes of its own. Everything is set on the `details` elements inside it.",
        },
        {
          type: "table",
          caption: "Attributes on each `details`",
          columns: ["Attribute", "Values", "Default", "What it does"],
          rows: [
            ["`open`", "Present or absent", "Absent", "Shows the section."],
            [
              "`name`",
              "Text",
              "None",
              "Sections with the same name close each other.",
            ],
          ],
        },
        {
          type: "text",
          text: "Listen for the native `toggle` event on a `details` element.",
        },
      ],
    },
  ],
};
