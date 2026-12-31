import type { Meta, StoryObj } from "@storybook/html";
import "../button/button.js";
import "./search.js";
import type { SearchStoryArgs } from "./search.types.js";

const search = ({ label = "", button = "" }: SearchStoryArgs): string => `
  <hds-search>
    <form action="#results">
      <label for="q">${label}</label>
      <input type="search" id="q" name="q" autocapitalize="none" spellcheck="false" />
      <hds-button type="submit">${button}</hds-button>
    </form>
  </hds-search>
`;

const meta = {
  title: "Components/Search",
  component: "hds-search",
  argTypes: {
    label: {
      control: "text",
      description: "Storybook-only: the text of the label.",
    },
    button: {
      control: "text",
      description: "Storybook-only: the text of the button.",
    },
  },
  parameters: {
    docs: {
      description: {
        component:
          "`hds-search` styles a search form and marks it as a search landmark. You write the form, label, and input, so it still sends without JavaScript.",
      },
    },
  },
} satisfies Meta<SearchStoryArgs>;

export default meta;
type Story = StoryObj<SearchStoryArgs>;

export const Playground: Story = {
  args: { label: "Search this site", button: "Search" },
  render: search,
};

export const WithoutVisibleLabel: Story = {
  parameters: {
    docs: {
      description: {
        story: "In a header, name the input with `aria-label` instead.",
      },
    },
  },
  render: () => `
    <hds-search>
      <form action="#results">
        <input type="search" name="q" aria-label="Search this site" autocapitalize="none" spellcheck="false" />
        <hds-button type="submit">Search</hds-button>
      </form>
    </hds-search>
  `,
};
