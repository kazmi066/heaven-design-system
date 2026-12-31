import { BADGE_VARIANTS } from "../../../src/components/badge/badge.constants";
import type { ComponentDoc } from "./types";

export const badge: ComponentDoc = {
  slug: "badge",
  title: "Badge",
  tag: "hds-badge",
  summary: "Labels something with a status, a count, or a short note.",
  intro: [
    {
      type: "playground",
      id: "badge-playground",
      title: "Badge",
      tag: "hds-badge",
      controls: [
        { kind: "text", name: "content", label: "Text", value: "Approved" },
        {
          kind: "select",
          name: "variant",
          label: "Variant",
          options: BADGE_VARIANTS,
          value: "default",
        },
        { kind: "switch", name: "dot", label: "Dot", value: false },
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
              title: "Use a badge for",
              items: [
                "the status of an item in a list or table",
                "a count next to a heading",
                "marking something as new",
              ],
            },
            {
              tone: "dont",
              title: "Use something else for",
              items: [
                "anything people press: use a button or a link",
                "a message: use an alert",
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
          id: "badge-variants",
          title: "Badge variants",
          html: [
            "<hds-badge>Draft</hds-badge>",
            '<hds-badge variant="secondary">Archived</hds-badge>',
            '<hds-badge variant="accent">New</hds-badge>',
            '<hds-badge variant="success">Approved</hds-badge>',
            '<hds-badge variant="warning">Expires soon</hds-badge>',
            '<hds-badge variant="danger">Rejected</hds-badge>',
            '<hds-badge variant="info">In review</hds-badge>',
          ].join("\n"),
        },
        {
          type: "text",
          text: "Use `accent` for the one thing you want people to notice. Keep one variant per status across the whole service.",
        },
      ],
    },
    {
      id: "dot",
      title: "Dot",
      blocks: [
        {
          type: "text",
          text: "Add `dot` for a status that can change, such as whether a service is running. The dot is decoration, so the words still have to say the status.",
        },
        {
          type: "demo",
          id: "badge-dot",
          title: "Badges with a dot",
          html: [
            '<hds-badge variant="success" dot>Online</hds-badge>',
            '<hds-badge variant="warning" dot>Delayed</hds-badge>',
            '<hds-badge variant="danger" dot>Offline</hds-badge>',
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
            "Write the status in words. The color only helps people who can see it.",
            "A badge is read as plain text. For a bare number, add hidden text that says what it counts.",
            'It is not announced when it changes. If that matters, say so in a `role="status"` element.',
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
              BADGE_VARIANTS.map((variant) => `\`${variant}\``).join(", "),
              "`default`",
              "Sets the look.",
            ],
            [
              "`dot`",
              "Present or absent",
              "Absent",
              "Adds a small dot before the text.",
            ],
          ],
        },
        {
          type: "text",
          text: "The text goes inside the element. Keep it to one or two words.",
        },
      ],
    },
  ],
};
