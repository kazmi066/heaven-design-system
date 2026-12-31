import type { ComponentDoc } from "./types";

export const steps: ComponentDoc = {
  slug: "steps",
  title: "Steps",
  tag: "hds-steps",
  summary: "Shows where people are in a longer task.",
  intro: [
    {
      type: "playground",
      id: "steps-playground",
      title: "Steps",
      tag: "hds-steps",
      wide: true,
      children: [
        '<ol aria-label="Progress">',
        '  <li><a href="#details">Your details</a></li>',
        '  <li aria-current="step">Your vehicle</li>',
        "  <li>Payment</li>",
        "  <li>Check and send</li>",
        "</ol>",
      ],
      controls: [
        { kind: "switch", name: "vertical", label: "Vertical", value: false },
        { kind: "switch", name: "complete", label: "Complete", value: false },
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
              title: "Use steps for",
              items: [
                "a form of three to six pages that everyone goes through in order",
                "the status of an application",
              ],
            },
            {
              tone: "dont",
              title: "Use something else for",
              items: [
                "a form where the pages depend on the answers: write “Page 2” instead",
                "sections people can open in any order: use tabs",
                "an upload: use progress",
              ],
            },
          ],
        },
      ],
    },
    {
      id: "marking",
      title: "Marking the steps",
      blocks: [
        {
          type: "text",
          text: 'Put `aria-current="step"` on the step people are on. The steps before it are drawn as done. When everything is finished, remove it and set `complete`.',
        },
        {
          type: "text",
          text: "Link the steps people have done when they can go back to them. Do not link the ones ahead.",
        },
      ],
    },
    {
      id: "status",
      title: "Showing a status",
      blocks: [
        {
          type: "text",
          text: "The steps sit in a row when there is room, and stack when there is not. Set `vertical` to always stack them, for example when each one has a date or a sentence.",
        },
        {
          type: "demo",
          id: "steps-status",
          title: "Status of an application",
          wide: true,
          html: [
            "<hds-steps vertical>",
            '  <ol aria-label="Your application">',
            "    <li>Application received <p>4 January 2027</p></li>",
            '    <li aria-current="step">Checking your documents <p>We will write to you by 30 January.</p></li>',
            "    <li>Decision</li>",
            "  </ol>",
            "</hds-steps>",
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
            "It is a real `ol`, so screen readers say how many steps there are and which one is current.",
            "Steps that are done have a check mark, so they do not depend on color. Screen readers hear “Done” before the name of the step.",
          ],
        },
        { type: "heading", text: "What you need to do" },
        {
          type: "list",
          items: [
            "Name the list with `aria-label`.",
            "Say the step in the page heading or title as well: “Your vehicle, step 2 of 4”.",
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
              "`vertical`",
              "Present or absent",
              "Absent",
              "Stacks the steps at every width.",
            ],
            [
              "`complete`",
              "Present or absent",
              "Absent",
              "Draws every step as done.",
            ],
            [
              "`done-label`",
              "Any text",
              "Done",
              "What screen readers hear for the check mark. Set it on pages in other languages.",
            ],
          ],
        },
        {
          type: "text",
          text: "Put one `ol` inside, with an `li` for each step. A step can hold a link and a `p` with details.",
        },
      ],
    },
  ],
};
