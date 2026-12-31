import type { ComponentDoc } from "./types";

export const skipLink: ComponentDoc = {
  slug: "skip-link",
  title: "Skip link",
  tag: "hds-skip-link",
  summary: "Lets keyboard users jump past the header and menus.",
  intro: [
    {
      type: "demo",
      id: "skip-link-default",
      title: "Skip link",
      wide: true,
      html: [
        '<hds-skip-link><a href="#content">Skip to main content</a></hds-skip-link>',
        '<main id="content" style="padding-block-start: 3rem">',
        "  <p>Select this text, then press Shift and Tab.</p>",
        "</main>",
      ].join("\n"),
    },
  ],
  sections: [
    {
      id: "when-to-use",
      title: "When to use it",
      blocks: [
        {
          type: "text",
          text: "Put one on every page that has a header or a menu before the content. Without it, people who use a keyboard have to go through every link in the header on every page.",
        },
        {
          type: "list",
          items: [
            "Make it the first thing inside `body`.",
            "Link to the `id` of your `main` element.",
            "One link is enough on most pages.",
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
            "It is a normal link, so it also works before any script has loaded.",
            "It stays out of sight until it has focus. Screen readers can always find it.",
            "It helps you meet WCAG 2.4.1, Bypass Blocks.",
          ],
        },
        { type: "heading", text: "What you need to do" },
        {
          type: "list",
          items: [
            "Try it on your own page: press Tab once, then Enter, then Tab again. Focus should land on the first link in the content.",
            "If you have a sticky header, set `scroll-padding-block-start` on `html` to its height, so it does not cover the heading.",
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
          text: "Put one `a` element inside, with your own text. The element has no attributes of its own.",
        },
      ],
    },
  ],
};
