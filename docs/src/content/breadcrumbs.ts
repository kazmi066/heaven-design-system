import { BREADCRUMB_LABEL } from "../../../src/components/breadcrumbs/breadcrumbs.constants";
import type { ComponentDoc } from "./types";

export const breadcrumbs: ComponentDoc = {
  slug: "breadcrumbs",
  title: "Breadcrumbs",
  tag: "hds-breadcrumbs",
  summary: "Shows where a page sits in the site and links back up.",
  intro: [
    {
      type: "demo",
      id: "breadcrumbs-default",
      title: "Breadcrumbs",
      html: [
        "<hds-breadcrumbs>",
        '  <a href="#home">Home</a>',
        '  <a href="#parking">Parking</a>',
        "  <span>Resident permits</span>",
        "</hds-breadcrumbs>",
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
              title: "Use breadcrumbs when",
              items: [
                "the site has three or more levels",
                "people often arrive from a search engine",
              ],
            },
            {
              tone: "dont",
              title: "Leave them out when",
              items: [
                "the page is a step in a form: use a back link",
                "the site has one or two levels",
              ],
            },
          ],
        },
        {
          type: "text",
          text: "Put them at the top of the page, above the main heading. They show the structure of the site, not the pages someone has visited.",
        },
      ],
    },
    {
      id: "long-trails",
      title: "Long trails",
      blocks: [
        {
          type: "text",
          text: "A long trail wraps onto the next line. Nothing is cut off or hidden.",
        },
        {
          type: "demo",
          id: "breadcrumbs-wrapping",
          title: "Breadcrumbs that wrap",
          html: [
            '<div style="inline-size: 18rem">',
            "  <hds-breadcrumbs>",
            '    <a href="#home">Home</a>',
            '    <a href="#housing">Housing</a>',
            '    <a href="#repairs">Repairs and maintenance</a>',
            "    <span>Report a repair</span>",
            "  </hds-breadcrumbs>",
            "</div>",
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
            "It is a `nav` with a list inside, so screen readers say how many levels there are.",
            'The last item gets `aria-current="page"` by itself.',
            "Links are underlined, so they do not rely on color. The arrows between them are not read out, and they flip in right-to-left pages.",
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
          text: "Write one element per level, in order. Use links for the pages above and a `span` for the current page.",
        },
        {
          type: "table",
          caption: "Attributes",
          columns: ["Attribute", "Values", "Default", "What it does"],
          rows: [
            [
              "`label`",
              "Text",
              `\`${BREADCRUMB_LABEL}\``,
              "Names the navigation for screen readers. Set it when you translate.",
            ],
          ],
        },
      ],
    },
  ],
};
