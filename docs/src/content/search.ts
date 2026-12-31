import type { ComponentDoc } from "./types";

export const search: ComponentDoc = {
  slug: "search",
  title: "Search",
  tag: "hds-search",
  summary: "A search field and its button, marked as a search landmark.",
  intro: [
    {
      type: "demo",
      id: "search-default",
      title: "Search",
      wide: true,
      html: '<hds-search>\n  <form action="#results">\n    <label for="q">Search this site</label>\n    <input type="search" id="q" name="q" autocapitalize="none" spellcheck="false">\n    <hds-button type="submit">Search</hds-button>\n  </form>\n</hds-search>',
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
              title: "Use search for",
              items: [
                "finding pages on a site",
                "finding records in a long list",
              ],
            },
            {
              tone: "dont",
              title: "Use something else for",
              items: [
                "a list short enough to scan",
                "picking one of a set of answers: use a select",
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
          text: "You write a normal form with a label, an input, and a button. Enter sends it even before any script has loaded.",
        },
        {
          type: "demo",
          id: "search-no-label",
          title: "Search without a visible label",
          wide: true,
          html: '<hds-search>\n  <form action="#results">\n    <input type="search" name="q" aria-label="Search this site" autocapitalize="none" spellcheck="false">\n    <hds-button type="submit">Search</hds-button>\n  </form>\n</hds-search>',
        },
        {
          type: "text",
          text: "In a header, where space is short, you can leave out the label and name the input with `aria-label`.",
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
            "The element has the `search` role, so screen reader users can jump straight to it.",
            "The magnifying glass is decoration. The button has a word on it.",
          ],
        },
        { type: "heading", text: "What you need to do" },
        {
          type: "list",
          items: [
            "Name the input with a `label` or an `aria-label`. A placeholder is not enough.",
            "If a page has more than one search, give each `hds-search` its own `aria-label`.",
            "On the results page, keep the words people searched for in the field and say how many results there are.",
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
          text: "The element has no attributes of its own. Set `action`, `method`, and `name` on the form and input, as you would without it.",
        },
      ],
    },
  ],
};
