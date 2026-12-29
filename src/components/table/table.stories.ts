import type { Meta, StoryObj } from "@storybook/html";
import "../badge/badge.js";
import "./table.js";
import type { TableStoryArgs } from "./table.types.js";

const table = ({
  caption = "Parking permit fees",
  pinFirstColumn = false,
}: TableStoryArgs): string => `
  <hds-table${pinFirstColumn ? " pin-first-column" : ""}>
    <table>
      <caption>${caption}</caption>
      <thead>
        <tr>
          <th scope="col">Permit</th>
          <th scope="col">Who it is for</th>
          <th scope="col" data-numeric>6 months</th>
          <th scope="col" data-numeric>12 months</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <th scope="row">Resident</th>
          <td>People who live in the zone</td>
          <td data-numeric>£45.00</td>
          <td data-numeric>£80.00</td>
        </tr>
        <tr>
          <th scope="row">Business</th>
          <td>Companies based in the zone</td>
          <td data-numeric>£160.00</td>
          <td data-numeric>£300.00</td>
        </tr>
        <tr>
          <th scope="row">Carer</th>
          <td>People who visit someone to care for them</td>
          <td data-numeric>£0.00</td>
          <td data-numeric>£0.00</td>
        </tr>
      </tbody>
    </table>
  </hds-table>
`;

const meta = {
  title: "Components/Table",
  component: "hds-table",
  argTypes: {
    caption: {
      control: "text",
      description: "Storybook-only: text of the `caption` element.",
    },
    pinFirstColumn: {
      control: "boolean",
      description: "Keeps the first column in view while the rest scrolls.",
      table: { defaultValue: { summary: "false" } },
    },
  },
  parameters: {
    layout: "padded",
    docs: {
      description: {
        component:
          "`hds-table` styles a native `table` and lets it scroll sideways when it does not fit. Write the table as usual, with a `caption` and a `scope` on each header cell. Add `data-numeric` to cells that hold numbers people compare. The scroll area becomes a tab stop, named by the caption, only while there is something to scroll to.",
      },
    },
  },
} satisfies Meta<TableStoryArgs>;

export default meta;
type Story = StoryObj<TableStoryArgs>;

export const Playground: Story = {
  args: {
    caption: "Parking permit fees",
    pinFirstColumn: false,
  },
  render: table,
};

export const WithBadgesAndLinks: Story = {
  name: "With Badges And Links",
  render: () => `
    <hds-table>
      <table>
        <caption>Your applications</caption>
        <thead>
          <tr>
            <th scope="col">Application</th>
            <th scope="col">Sent</th>
            <th scope="col">Status</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <th scope="row"><a href="#permit">Resident permit</a></th>
            <td>3 March 2026</td>
            <td><hds-badge variant="success">Approved</hds-badge></td>
          </tr>
          <tr>
            <th scope="row"><a href="#skip">Skip on the road</a></th>
            <td>18 March 2026</td>
            <td><hds-badge variant="warning">Needs a photo</hds-badge></td>
          </tr>
        </tbody>
      </table>
    </hds-table>
  `,
};

const MONTHS = ["January", "February", "March", "April", "May", "June"];
const CENTRES: [string, number[]][] = [
  ["Northgate", [1204, 1180, 1322, 1290, 1411, 1386]],
  ["Riverside", [845, 902, 911, 876, 940, 1003]],
  ["Station Road", [2310, 2275, 2498, 2404, 2533, 2619]],
];

const numberCells = (values: number[]): string =>
  values
    .map((value) => `<td data-numeric>${value.toLocaleString("en")}</td>`)
    .join("");

export const PinnedColumn: Story = {
  name: "Pinned Column",
  parameters: {
    docs: {
      description: {
        story:
          "With `pin-first-column` the row headers stay in view while the other columns scroll.",
      },
    },
  },
  render: () => `
    <div style="max-inline-size: 24rem">
      <hds-table pin-first-column>
        <table>
          <caption>Visits to each centre in 2026</caption>
          <thead>
            <tr>
              <th scope="col">Centre</th>
              ${MONTHS.map((month) => `<th scope="col" data-numeric>${month}</th>`).join("")}
            </tr>
          </thead>
          <tbody>
            ${CENTRES.map(
              ([name, visits]) =>
                `<tr><th scope="row">${name}</th>${numberCells(visits)}</tr>`,
            ).join("")}
          </tbody>
          <tfoot>
            <tr>
              <th scope="row">Total</th>
              ${numberCells(
                MONTHS.map((_, month) =>
                  CENTRES.reduce(
                    (sum, [, visits]) => sum + (visits[month] ?? 0),
                    0,
                  ),
                ),
              )}
            </tr>
          </tfoot>
        </table>
      </hds-table>
    </div>
  `,
};
