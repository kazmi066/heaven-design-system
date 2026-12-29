import { TABS_VARIANTS } from "../../../src/components/tabs/tabs.constants";
import type { ComponentDoc } from "./types";

const tabs = (variant: string, label: string, items: [string, string][]) =>
  [
    `<hds-tabs${variant ? ` variant="${variant}"` : ""}>`,
    `  <div role="tablist" aria-label="${label}">`,
    ...items.map(
      ([title], index) =>
        `    <button type="button" aria-selected="${index === 0}">${title}</button>`,
    ),
    "  </div>",
    ...items.map(
      ([, text], index) =>
        `  <div role="tabpanel"${index === 0 ? "" : ' hidden="until-found"'}><p>${text}</p></div>`,
    ),
    "</hds-tabs>",
  ].join("\n");

export const tabsDoc: ComponentDoc = {
  slug: "tabs",
  title: "Tabs",
  tag: "hds-tabs",
  summary: "Splits related content into panels and shows one at a time.",
  intro: [
    {
      type: "demo",
      id: "tabs-underline",
      title: "Tabs",
      wide: true,
      html: tabs("", "Parking permit guidance", [
        ["Eligibility", "You can apply if you live on a street with permits."],
        ["Documents", "Have proof of your address and your car registration."],
        ["How to apply", "It takes about 15 minutes. You can save and return."],
      ]),
    },
  ],
  sections: [
    {
      id: "when-to-use",
      title: "When to use it",
      blocks: [
        {
          type: "text",
          text: "Tabs hide content. Use them only when people need one panel at a time and can tell from the label which one that is.",
        },
        {
          type: "compare",
          columns: [
            {
              tone: "do",
              title: "Use tabs for",
              items: [
                "a few sections of one topic",
                "different views of the same data",
              ],
            },
            {
              tone: "dont",
              title: "Use something else for",
              items: [
                "moving between pages: use links",
                "steps in an order: use separate pages",
                "content people compare or read in full: use headings",
                "many short questions: use an accordion",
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
          type: "text",
          text: "The default underline suits sections of a page. Use `pills` to switch the view of one thing, such as a chart.",
        },
        {
          type: "demo",
          id: "tabs-pills",
          title: "Pill tabs",
          wide: true,
          html: tabs("pills", "Time period", [
            ["Week", "14 applications this week."],
            ["Month", "61 applications this month."],
            ["Year", "702 applications this year."],
          ]),
        },
      ],
    },
    {
      id: "markup",
      title: "Markup",
      blocks: [
        {
          type: "list",
          items: [
            "Write one button per tab, then one panel per tab in the same order.",
            'Set `aria-selected="true"` on the first tab and `hidden="until-found"` on the other panels, so the page looks right before the script runs.',
            "Leave out the ids. The component adds them and connects each tab to its panel.",
          ],
        },
        {
          type: "text",
          text: 'With `hidden="until-found"`, find in page can still find text in a closed panel, and opens its tab.',
        },
        {
          type: "text",
          text: "Tabs that do not fit stay on one row and scroll, with a fade at the edge that has more.",
        },
      ],
    },
    {
      id: "accessibility",
      title: "Accessibility",
      blocks: [
        { type: "heading", text: "Keyboard" },
        {
          type: "table",
          caption: "Keys the tabs respond to",
          columns: ["Key", "What it does"],
          rows: [
            ["Tab", "Moves to the selected tab, then to the panel."],
            [
              "Left and right arrows",
              "Move to the next or previous tab and show its panel.",
            ],
            ["Home and End", "Move to the first or last tab."],
            [
              "Enter or Space",
              "Shows the panel when `activation` is `manual`.",
            ],
          ],
        },
        { type: "heading", text: "What you need to do" },
        {
          type: "list",
          items: [
            "Name the tab list with `aria-label` or `aria-labelledby`.",
            "Keep labels to one or two words.",
            'Set `activation="manual"` when showing a panel loads something slow.',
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
              TABS_VARIANTS.map((variant) => `\`${variant}\``).join(", "),
              "`underline`",
              "Sets the look.",
            ],
            [
              "`activation`",
              "`manual`, or absent",
              "Absent",
              "With `manual`, arrow keys move focus only and Enter or Space shows the panel.",
            ],
          ],
        },
        {
          type: "text",
          text: "The `hds-tabs-change` event fires when the selection changes. Its `detail` has the new `index`, `tab`, and `panel`. Read or set the `selectedIndex` property from a script.",
        },
      ],
    },
  ],
};
