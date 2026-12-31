import type { ComponentDoc } from "./types";

const row = (key: string, value: string, action = ""): string[] => [
  "    <div>",
  `      <dt>${key}</dt>`,
  `      <dd>${value}</dd>`,
  ...(action
    ? [
        `      <dd data-actions><a href="#${action}" aria-label="Change ${action}">Change</a></dd>`,
      ]
    : []),
  "    </div>",
];

const list = (...rows: string[][]): string =>
  [
    "<hds-summary-list>",
    "  <dl>",
    ...rows.flat(),
    "  </dl>",
    "</hds-summary-list>",
  ].join("\n");

export const summaryList: ComponentDoc = {
  slug: "summary-list",
  title: "Summary list",
  tag: "hds-summary-list",
  summary: "Shows facts about one thing, such as answers to check.",
  intro: [
    {
      type: "demo",
      id: "summary-list-default",
      title: "Summary list",
      wide: true,
      html: list(
        row("Name", "Sam Patel", "name"),
        row("Date of birth", "27 March 1985", "birth"),
        row("Permit", "Resident, 12 months", "permit"),
      ),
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
              title: "Use a summary list to",
              items: [
                "let people check their answers before they send a form",
                "show the details of one application, person, or payment",
              ],
            },
            {
              tone: "dont",
              title: "Use something else to",
              items: [
                "compare several things: use a table",
                "show steps or plain points: use a list",
              ],
            },
          ],
        },
      ],
    },
    {
      id: "check-answers",
      title: "Checking answers",
      blocks: [
        {
          type: "text",
          text: "Put a “Change” link on every row people can edit, and take them back to this page once they have. Show answers the way people think of them: “27 March 1985”, not “1985-03-27”.",
        },
        {
          type: "text",
          text: "For a long form, use one list per section with a heading above each.",
        },
      ],
    },
    {
      id: "without-links",
      title: "Without links",
      blocks: [
        {
          type: "demo",
          id: "summary-list-plain",
          title: "Summary list without links",
          wide: true,
          html: list(
            row("Reference", "PP-20418"),
            row("Status", '<hds-badge variant="success">Approved</hds-badge>'),
            row("Valid until", "31 March 2027"),
          ),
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
            "It is a real `dl`, so screen readers connect each name to its value.",
            "In a narrow space the value moves below its name. The reading order stays the same.",
          ],
        },
        { type: "heading", text: "What you need to do" },
        {
          type: "list",
          items: [
            "Say what each link changes. Use `aria-label`, and start it with the visible word: “Change name”.",
            "Write “Not provided” for a question someone skipped. Do not leave the value empty.",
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
          caption: "What goes inside",
          columns: ["Element", "What it is for"],
          rows: [
            ["`dl`", "One list, directly inside the element."],
            ["`div`", "One row, with a `dt` and a `dd`."],
            [
              "`dd` with `data-actions`",
              "Links for the row. They sit at the end when there is room.",
            ],
          ],
        },
        { type: "text", text: "The element has no attributes of its own." },
      ],
    },
  ],
};
