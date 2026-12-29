import { ALERT_VARIANTS } from "../../../src/components/alert/alert.constants";
import type { ComponentDoc } from "./types";

export const alert: ComponentDoc = {
  slug: "alert",
  title: "Alert",
  tag: "hds-alert",
  summary: "Gives people an important message in the flow of the page.",
  intro: [
    {
      type: "playground",
      id: "alert-playground",
      title: "Alert",
      tag: "hds-alert",
      wide: true,
      children: [
        "<h2>Your session will end soon</h2>",
        "<p>Save your progress or you will need to start again.</p>",
      ],
      controls: [
        {
          kind: "select",
          name: "variant",
          label: "Variant",
          options: ALERT_VARIANTS,
          value: "info",
        },
        {
          kind: "switch",
          name: "dismissible",
          label: "Can be dismissed",
          value: false,
        },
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
              title: "Use an alert to",
              items: [
                "confirm that something worked",
                "list the errors at the top of a form",
                "warn about something that affects this page",
              ],
            },
            {
              tone: "dont",
              title: "Use something else to",
              items: [
                "point out one wrong answer: use the field's own error",
                "ask for a decision: use a dialog",
                "show a status in a table: use a badge",
              ],
            },
          ],
        },
        {
          type: "text",
          text: "Use as few as you can. People learn to skip a page full of alerts.",
        },
      ],
    },
    {
      id: "variants",
      title: "Variants",
      blocks: [
        {
          type: "demo",
          id: "alert-variants",
          title: "Alert variants",
          wide: true,
          html: [
            '<hds-alert variant="info"><p>Our phone lines close at 6pm today.</p></hds-alert>',
            '<hds-alert variant="success"><p>We have received your application.</p></hds-alert>',
            '<hds-alert variant="warning"><p>Your permit runs out in 5 days.</p></hds-alert>',
            '<hds-alert variant="danger"><p>We could not take your payment.</p></hds-alert>',
          ].join("\n"),
        },
        {
          type: "table",
          caption: "Choosing a variant",
          columns: ["Variant", "Use it for"],
          rows: [
            ["`info`", "News that helps but needs no action."],
            ["`success`", "Something the person did has worked."],
            ["`warning`", "Something they should act on soon."],
            ["`danger`", "Something went wrong and they need to fix it."],
          ],
        },
      ],
    },
    {
      id: "error-summary",
      title: "Error summary",
      blocks: [
        {
          type: "text",
          text: "When a form has errors, list them at the top and link each one to its field.",
        },
        {
          type: "demo",
          id: "alert-error-summary",
          title: "Error summary",
          wide: true,
          html: [
            '<hds-alert variant="danger" role="alert">',
            "  <h2>There is a problem</h2>",
            "  <ul>",
            '    <li><a href="#birth">Enter your date of birth</a></li>',
            '    <li><a href="#postcode">Enter a postcode, like AA1 1AA</a></li>',
            "  </ul>",
            "</hds-alert>",
          ].join("\n"),
        },
      ],
    },
    {
      id: "accessibility",
      title: "Accessibility",
      blocks: [
        {
          type: "text",
          text: "Hidden text says “Warning:” or “Error:” before the message, so the meaning does not depend on the color or the icon.",
        },
        { type: "heading", text: "What you need to do" },
        {
          type: "list",
          items: [
            "An alert that is there when the page loads needs no `role`.",
            'When a script adds one, use `role="status"`, or `role="alert"` for an error that cannot wait.',
            "Pick a heading level that fits the page, or leave the heading out.",
            "Do not remove an alert on a timer. Some people need longer to read it.",
            "When an alert is dismissed, move focus somewhere sensible. The button that had focus is gone.",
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
              ALERT_VARIANTS.map((variant) => `\`${variant}\``).join(", "),
              "`info`",
              "Sets the tone, the icon, and the hidden label.",
            ],
            [
              "`dismissible`",
              "Present or absent",
              "Absent",
              "Adds a button that hides the alert.",
            ],
            ["`close-label`", "Text", "`Dismiss`", "Names that button."],
          ],
        },
        {
          type: "table",
          caption: "Slots",
          columns: ["Slot", "What goes in it"],
          rows: [
            ["Default", "A heading, text, a list, or a button."],
            ["`label`", "Your own hidden label, for translations."],
          ],
        },
        {
          type: "text",
          text: "The `hds-alert-dismiss` event fires before the alert is hidden. Call `preventDefault()` to keep it.",
        },
      ],
    },
  ],
};
