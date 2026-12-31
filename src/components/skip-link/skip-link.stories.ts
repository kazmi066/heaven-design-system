import type { Meta, StoryObj } from "@storybook/html";
import "./skip-link.js";
import type { SkipLinkStoryArgs } from "./skip-link.types.js";

const page = ({ text = "Skip to main content" }: SkipLinkStoryArgs): string => `
  <hds-skip-link><a href="#main-content">${text}</a></hds-skip-link>
  <main
    id="main-content"
    style="padding-block-start: var(--hds-space-2xl); color: var(--hds-color-text); font-family: var(--hds-font-family)"
  >
    <h1>Parking permits</h1>
    <p>Click this text, then press Shift and Tab to see the skip link.</p>
  </main>
`;

const meta = {
  title: "Components/Skip Link",
  component: "hds-skip-link",
  argTypes: {
    text: {
      control: "text",
      description: "Storybook-only: the text of the link you write inside.",
      table: { defaultValue: { summary: "Skip to main content" } },
    },
  },
  parameters: {
    layout: "padded",
    docs: {
      description: {
        component:
          "`hds-skip-link` lets keyboard users jump past the header and menus. Make it the first thing in the page, with a link to the `id` of your `main` element. It stays out of sight until it has focus.",
      },
      story: { inline: false, iframeHeight: 240 },
    },
  },
} satisfies Meta<SkipLinkStoryArgs>;

export default meta;
type Story = StoryObj<SkipLinkStoryArgs>;

export const Playground: Story = {
  args: { text: "Skip to main content" },
  render: page,
};
