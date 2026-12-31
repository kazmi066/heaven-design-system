import { LINK_VARIANTS } from "../../../src/components/link/link.constants";
import type { ComponentDoc } from "./types";

export const link: ComponentDoc = {
  slug: "link",
  title: "Link",
  tag: "hds-link",
  summary: "Takes people to another page or another part of this one.",
  intro: [
    {
      type: "playground",
      id: "link-playground",
      title: "Link",
      tag: "hds-link",
      controls: [
        {
          kind: "select",
          name: "variant",
          label: "Variant",
          options: LINK_VARIANTS,
          value: "default",
        },
        { kind: "switch", name: "arrow", label: "Arrow", value: false },
      ],
      children: ['<a href="#guidance">Check if you can apply</a>'],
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
              title: "Use a link for",
              items: [
                "going to another page",
                "jumping to a part of this page",
                "downloading a file",
              ],
            },
            {
              tone: "dont",
              title: "Use something else for",
              items: [
                "doing something, such as saving or sending: use a button",
              ],
            },
          ],
        },
      ],
    },
    {
      id: "variants",
      title: "Variants",
      blocks: [
        {
          type: "demo",
          id: "link-variants",
          title: "Link variants",
          wide: true,
          html: '<p>Before you start, <hds-link><a href="#check">check if you can apply</a></hds-link>.</p>\n<p>Last updated by <hds-link variant="quiet"><a href="#team">the licensing team</a></hds-link>.</p>\n<hds-link arrow><a href="#services">See all services</a></hds-link>',
        },
        {
          type: "list",
          items: [
            "`default` stands out in text.",
            "`quiet` takes the color of the text around it, for links that matter less. It keeps its underline.",
            "Add `arrow` to a link that sits on its own line and leads people on.",
          ],
        },
      ],
    },
    {
      id: "new-tab",
      title: "Links that open a new tab",
      blocks: [
        {
          type: "text",
          text: 'Set `target="_blank"` on the `a`. The link gets an icon, and screen readers add “(opens in a new tab)”.',
        },
        {
          type: "demo",
          id: "link-new-tab",
          title: "Link that opens a new tab",
          html: '<hds-link><a href="#law" target="_blank">Read the law</a></hds-link>',
        },
        {
          type: "text",
          text: "Do this only when people would lose their work otherwise, such as help in the middle of a form.",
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
            "Links are always underlined, so they never rely on color.",
            "You write a real `a`, so it works before any script has loaded.",
          ],
        },
        { type: "heading", text: "What you need to do" },
        {
          type: "list",
          items: [
            "Write text that makes sense on its own. “Check if you can apply” is better than “click here”.",
            "For a file, say its type and size: “Guidance (PDF, 2 MB)”.",
            "Translate the new tab message with `new-tab-label`.",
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
              "`variant`",
              LINK_VARIANTS.map((variant) => `\`${variant}\``).join(", "),
              "`default`",
              "Sets the look.",
            ],
            [
              "`arrow`",
              "Present or absent",
              "Absent",
              "Adds an arrow after the text.",
            ],
            [
              "`new-tab-label`",
              "Text",
              "`(opens in a new tab)`",
              "What screen readers add to a link that opens a new tab.",
            ],
          ],
        },
        {
          type: "text",
          text: "Put one `a` element inside. Set `href`, `target`, and `download` on it.",
        },
      ],
    },
  ],
};
