import type { ComponentDoc } from "./types";

export const card: ComponentDoc = {
  slug: "card",
  title: "Card",
  tag: "hds-card",
  summary: "Groups one thing, such as a service or an article.",
  intro: [
    {
      type: "demo",
      id: "card-link",
      title: "Card that links to a page",
      wide: true,
      html: [
        '<hds-card style="max-inline-size: 22rem">',
        '  <h3><a href="#permit">Apply for a parking permit</a></h3>',
        "  <p>Get a resident or visitor permit for your street.</p>",
        "</hds-card>",
      ].join("\n"),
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
              title: "Use cards for",
              items: [
                "a set of similar things people choose from",
                "a summary that leads to a full page",
              ],
            },
            {
              tone: "dont",
              title: "Use something else for",
              items: [
                "ordinary sections of a page: use headings",
                "a message: use an alert",
                "a long list people scan: use a plain list or a table",
              ],
            },
          ],
        },
      ],
    },
    {
      id: "links",
      title: "Links and actions",
      blocks: [
        {
          type: "text",
          text: "Put the link in the heading and the whole card can be pressed. It is still one link, so keyboard and screen reader users meet it once. Other links and buttons keep working on their own.",
        },
        {
          type: "demo",
          id: "card-actions",
          title: "Card with actions",
          wide: true,
          html: [
            '<hds-card style="max-inline-size: 22rem">',
            "  <h3>Resident permit</h3>",
            "  <p>Runs out on 14 March.</p>",
            "  <footer>",
            '    <hds-button size="s">Renew permit</hds-button>',
            '    <hds-button size="s" variant="ghost">Cancel permit</hds-button>',
            "  </footer>",
            "</hds-card>",
          ].join("\n"),
        },
      ],
    },
    {
      id: "tones",
      title: "Tones",
      blocks: [
        {
          type: "demo",
          id: "card-tones",
          title: "Card tones",
          wide: true,
          html: [
            '<div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(10rem, 1fr)); gap: 1rem">',
            "  <hds-card><h3>Default</h3><p>Most cards.</p></hds-card>",
            '  <hds-card tone="soft"><h3>Soft</h3><p>A quiet highlight.</p></hds-card>',
            '  <hds-card tone="solid"><h3>Solid</h3><p>One per page.</p></hds-card>',
            "</div>",
          ].join("\n"),
        },
        {
          type: "text",
          text: "Use `solid` for the one card that matters most. Two of them cancel each other out.",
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
            "Pick the heading level that follows the heading above the cards.",
            "Write link text that makes sense alone, not “Read more”.",
            "Put a set of cards in a list, so screen readers say how many there are.",
            "Give images an `alt`, or an empty one when they only decorate.",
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
              "`tone`",
              "`soft`, `solid`, or absent",
              "Absent",
              "Sets the fill.",
            ],
          ],
        },
        {
          type: "table",
          caption: "Content, in this order",
          columns: ["Element", "What it is for"],
          rows: [
            [
              "`img`, `picture`, `video`, or `svg`",
              "An image that runs to the edges.",
            ],
            ["A heading", "The title. Put the link in here."],
            ["Anything else", "The text."],
            ["`footer`", "Buttons or links."],
          ],
        },
        { type: "text", text: "Every part is optional." },
      ],
    },
  ],
};
