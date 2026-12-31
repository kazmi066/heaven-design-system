import type { Meta, StoryObj } from "@storybook/html";
import "../badge/badge.js";
import "./summary-list.js";
import type { SummaryListStoryArgs } from "./summary-list.types.js";

const ANSWERS = [
  ["Name", "Sam Patel"],
  ["Date of birth", "27 March 1985"],
  ["Address", "14 Mill Lane<br />Northgate<br />AA1 1AA"],
  ["Permit", "Resident, 12 months"],
] as const;

const summaryList = ({ actions = true }: SummaryListStoryArgs): string => `
  <hds-summary-list>
    <dl>
      ${ANSWERS.map(
        ([key, value]) => `
      <div>
        <dt>${key}</dt>
        <dd>${value}</dd>
        ${actions ? `<dd data-actions><a href="#change" aria-label="Change ${key.toLowerCase()}">Change</a></dd>` : ""}
      </div>`,
      ).join("")}
    </dl>
  </hds-summary-list>
`;

const meta = {
  title: "Components/Summary List",
  component: "hds-summary-list",
  argTypes: {
    actions: {
      control: "boolean",
      description: "Storybook-only: adds a link to change each answer.",
      table: { defaultValue: { summary: "true" } },
    },
  },
  parameters: {
    layout: "padded",
    docs: {
      description: {
        component:
          "`hds-summary-list` styles a native `dl` that sums up facts about one thing, such as the answers people check before they send a form. Wrap each `dt` and `dd` in a `div`, and add `data-actions` to a `dd` that holds links. In a narrow space each value moves below its name.",
      },
    },
  },
} satisfies Meta<SummaryListStoryArgs>;

export default meta;
type Story = StoryObj<SummaryListStoryArgs>;

export const Playground: Story = {
  args: { actions: true },
  render: summaryList,
};

export const WithoutActions: Story = {
  name: "Without Actions",
  render: () => `
    <hds-summary-list>
      <dl>
        <div>
          <dt>Reference</dt>
          <dd>PP-20418</dd>
        </div>
        <div>
          <dt>Status</dt>
          <dd><hds-badge variant="success">Approved</hds-badge></dd>
        </div>
        <div>
          <dt>Valid until</dt>
          <dd>31 March 2027</dd>
        </div>
      </dl>
    </hds-summary-list>
  `,
};
