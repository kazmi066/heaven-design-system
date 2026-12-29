import type { Meta, StoryObj } from "@storybook/html";
import "./card.js";
import "../badge/badge.js";
import "../button/button.js";
import type { CardStoryArgs } from "./card.types.js";

const card = ({
  heading = "",
  text = "",
  href = "",
  tone = "",
}: CardStoryArgs): string => `
  <hds-card${tone ? ` tone="${tone}"` : ""}>
    <h3>${href ? `<a href="${href}">${heading}</a>` : heading}</h3>
    <p>${text}</p>
  </hds-card>
`;

const grid = (children: string): string =>
  `<div style="display: grid; grid-template-columns: repeat(auto-fill, minmax(16rem, 1fr)); gap: var(--hds-space-md);">${children}</div>`;

const SERVICES = [
  {
    heading: "Apply for a parking permit",
    text: "Get a resident or visitor permit for your street.",
  },
  {
    heading: "Report a missed bin collection",
    text: "Tell us if your bin was not emptied on collection day.",
  },
  {
    heading: "Pay your council tax",
    text: "Pay a bill, set up a direct debit, or check your balance.",
  },
];

const media = `
  <svg viewBox="0 0 320 180" role="img" aria-label="A library building beside a park">
    <rect width="320" height="180" fill="var(--hds-color-info-soft)"/>
    <rect x="70" y="70" width="140" height="80" fill="var(--hds-color-surface)"/>
    <polygon points="60,72 140,30 220,72" fill="var(--hds-color-info-strong)"/>
    <rect x="125" y="105" width="30" height="45" fill="var(--hds-color-info-strong)"/>
    <circle cx="255" cy="115" r="30" fill="var(--hds-color-success-strong)"/>
    <rect x="251" y="135" width="8" height="15" fill="var(--hds-color-text-on-success-soft)"/>
    <rect y="150" width="320" height="30" fill="var(--hds-color-success-soft)"/>
  </svg>
`;

const meta = {
  title: "Components/Card",
  component: "hds-card",
  parameters: {
    layout: "padded",
    docs: {
      description: {
        component:
          "`hds-card` groups one piece of content, such as a service, an article, or a summary. Its children are plain HTML in this order, each optional: media (`img`, `picture`, `video`, or `svg`), a heading (or an `hgroup` or `header` around it), content, and a `footer` for actions. When the heading holds a link, the whole card becomes clickable through that one link, and any other links or buttons inside stay clickable on their own. The card is exposed as an article, so pick the heading level that fits the page.",
      },
    },
  },
  argTypes: {
    tone: {
      control: "select",
      options: ["", "soft", "solid"],
      description:
        "Fill of the card. Leave empty for a white card, `soft` for a tint, or `solid` for one highlighted card.",
    },
    heading: { control: "text", description: "Storybook-only: heading text." },
    text: { control: "text", description: "Storybook-only: paragraph text." },
    href: {
      control: "text",
      description:
        "Storybook-only: link inside the heading. Leave empty for a static card.",
    },
  },
} satisfies Meta<CardStoryArgs>;

export default meta;
type Story = StoryObj<CardStoryArgs>;

export const Playground: Story = {
  args: { ...SERVICES[0], tone: "", href: "#parking-permit" },
  render: (args) => `<div style="max-inline-size: 22rem;">${card(args)}</div>`,
};

export const LinkCards: Story = {
  name: "Link Cards",
  parameters: {
    docs: {
      description: {
        story:
          "A grid of services. Each card is one link, named by its heading, so a screen reader's link list stays short and clear.",
      },
    },
  },
  render: () =>
    grid(
      SERVICES.map((service, index) =>
        card({ ...service, href: `#service-${index}` }),
      ).join(""),
    ),
};

export const Tones: Story = {
  parameters: {
    docs: {
      description: {
        story:
          "Use `soft` to group or quieten, and `solid` for a single card that should stand out. On a solid card use default or secondary buttons, because soft and ghost buttons are not designed for that fill.",
      },
    },
  },
  render: () =>
    grid(
      (["", "soft", "solid"] as const)
        .map((tone, index) =>
          card({ ...SERVICES[index], tone, href: `#tone-${index}` }),
        )
        .join(""),
    ),
};

export const Static: Story = {
  parameters: {
    docs: {
      description: {
        story:
          "Without a link in the heading the card is plain content and has no hover effect.",
      },
    },
  },
  render: () =>
    grid(`
      <hds-card>
        <h3>Opening hours</h3>
        <dl style="display: grid; grid-template-columns: auto 1fr; gap: var(--hds-space-2xs) var(--hds-space-md);">
          <dt>Monday to Friday</dt><dd style="margin: 0;">9am to 5pm</dd>
          <dt>Saturday</dt><dd style="margin: 0;">10am to 1pm</dd>
          <dt>Sunday</dt><dd style="margin: 0;">Closed</dd>
        </dl>
      </hds-card>
    `),
};

export const WithMedia: Story = {
  name: "With Media",
  parameters: {
    docs: {
      description: {
        story:
          "Media as the first child runs to the card's edges at a 16:9 ratio.",
      },
    },
  },
  render: () =>
    grid(`
      <hds-card>
        ${media}
        <h3><a href="#library">Central Library reopens</a></h3>
        <p>The refurbished library opens on 6 January with longer hours and a new children's area.</p>
      </hds-card>
    `),
};

export const WithActions: Story = {
  name: "With Actions",
  parameters: {
    docs: {
      description: {
        story:
          "A `header` holds the heading with a badge, and a `footer` holds independent actions. The footer button stays clickable on top of the card link.",
      },
    },
  },
  render: () =>
    grid(`
      <hds-card>
        <header>
          <h3><a href="#application-4821">Blue Badge application</a></h3>
          <div><hds-badge variant="warning">Waiting for documents</hds-badge></div>
        </header>
        <p>Reference HDN-4821. Upload proof of address by 14 December.</p>
        <footer>
          <hds-button size="s">Upload documents</hds-button>
        </footer>
      </hds-card>
      <hds-card>
        <header>
          <h3><a href="#application-3310">Garden waste subscription</a></h3>
          <div><hds-badge variant="success">Active</hds-badge></div>
        </header>
        <p>Collections every other Tuesday until 31 March 2027.</p>
        <footer>
          <hds-button size="s" variant="secondary">Renew</hds-button>
        </footer>
      </hds-card>
    `),
};

export const RightToLeft: Story = {
  name: "Right To Left",
  render: () => `
    <div dir="rtl" lang="ar">
      ${grid(`
        <hds-card>
          ${media}
          <h3><a href="#library-ar">إعادة افتتاح المكتبة المركزية</a></h3>
          <p>تفتح المكتبة أبوابها في السادس من يناير بساعات عمل أطول.</p>
        </hds-card>
      `)}
    </div>
  `,
};
