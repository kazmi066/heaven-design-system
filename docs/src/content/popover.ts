import type { ComponentDoc } from "./types";

export const popover: ComponentDoc = {
  slug: "popover",
  title: "Popover",
  tag: "hds-popover",
  summary: "Shows extra content next to a button when people ask for it.",
  intro: [
    {
      type: "demo",
      id: "popover-default",
      title: "Popover",
      tall: true,
      html: '<hds-popover>\n  <hds-button variant="soft">Why do we ask?</hds-button>\n  <div popover>\n    <p>We use your date of birth to check which rate applies to you.</p>\n  </div>\n</hds-popover>',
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
              title: "Use a popover for",
              items: [
                "a short explanation some people need",
                "a few links or settings that belong to one button",
              ],
            },
            {
              tone: "dont",
              title: "Use something else for",
              items: [
                "something everyone has to read: put it on the page",
                "a list of actions: use a dropdown menu",
                "a question that must be answered first: use a dialog",
              ],
            },
          ],
        },
        {
          type: "text",
          text: "A popover works on touchscreens and can hold links and buttons. A tooltip can do neither.",
        },
      ],
    },
    {
      id: "markup",
      title: "What goes inside",
      blocks: [
        {
          type: "text",
          text: "The first child is the button. The element with the `popover` attribute is the panel, and it can hold any content. The component connects the two for you.",
        },
        {
          type: "demo",
          id: "popover-actions",
          title: "Popover with a link and a button",
          tall: true,
          html: '<hds-popover>\n  <hds-button variant="soft">Share</hds-button>\n  <div popover id="share-panel">\n    <p>Anyone with <a href="#link">this link</a> can see the application.</p>\n    <hds-button size="sm" command="hide-popover" commandfor="share-panel">Done</hds-button>\n  </div>\n</hds-popover>',
        },
        {
          type: "text",
          text: 'To add a button that closes the panel, give the panel an `id` and the button `command="hide-popover"` and `commandfor` with that `id`.',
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
            "The button says whether the panel is open.",
            "Escape or a click outside closes the panel, and focus goes back to the button if it was inside.",
            "The rest of the page stays usable while it is open.",
            "The panel takes its name from the button. To give it another one, set `aria-label` on the panel.",
          ],
        },
        { type: "heading", text: "What you need to do" },
        {
          type: "list",
          items: [
            "Write a button that says what people will get, such as “Why do we ask?”.",
            "Do not hide anything people need to finish the task.",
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
          text: "The element has no attributes of its own. In scripts, read `open` to see whether the panel is showing. To react to changes, listen for the native `toggle` event on the panel.",
        },
      ],
    },
  ],
};
