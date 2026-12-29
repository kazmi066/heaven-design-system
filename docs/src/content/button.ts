import {
  BUTTON_SIZES,
  BUTTON_TYPES,
  BUTTON_VARIANTS,
} from "../../../src/components/button/button.constants";
import type { ComponentDoc } from "./types";

const CHECK_ICON =
  '<svg slot="start" aria-hidden="true" width="1em" height="1em" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3"><path d="M5 13l4 4L19 7" /></svg>';

const VARIANT_GUIDANCE: Record<string, { label: string; use: string }> = {
  default: {
    label: "Save and continue",
    use: "The main action on the page. Use one per page or dialog.",
  },
  soft: {
    label: "Add another person",
    use: "A supporting action that should still stand out from the page.",
  },
  secondary: {
    label: "Save as draft",
    use: "A second choice next to the main action.",
  },
  ghost: {
    label: "Cancel",
    use: "The quietest choice, such as cancelling or closing.",
  },
  success: {
    label: "Approve application",
    use: "An approval, when it sits beside a rejection.",
  },
  danger: {
    label: "Delete account",
    use: "An action that destroys something or is hard to undo. Ask for confirmation as well.",
  },
  warning: {
    label: "Pause payments",
    use: "An action that has consequences but can be undone.",
  },
  info: {
    label: "Request a review",
    use: "An action about information or advice. Rarely needed.",
  },
};

const SIZE_GUIDANCE: Record<string, { label: string; use: string }> = {
  s: {
    label: "Small",
    use: "36px tall. Dense tools and table rows, never the main action on a phone.",
  },
  m: { label: "Medium", use: "44px tall. The default, right for most pages." },
  l: {
    label: "Large",
    use: "52px tall. A start page with one clear thing to do.",
  },
};

// Fails the build when a new option lands without guidance, so the page can
// never quietly leave one out.
const guidance = (
  options: readonly string[],
  notes: Record<string, { label: string; use: string }>,
) =>
  options.map((option) => {
    const note = notes[option];

    if (!note) {
      throw new Error(
        `Button option "${option}" has no guidance in docs/src/content/button.ts.`,
      );
    }

    return { option, ...note };
  });

const variants = guidance(BUTTON_VARIANTS, VARIANT_GUIDANCE);
const sizes = guidance(BUTTON_SIZES, SIZE_GUIDANCE);

const values = (options: readonly string[]): string =>
  options.map((option) => `\`${option}\``).join(", ");

export const button: ComponentDoc = {
  slug: "button",
  title: "Button",
  tag: "hds-button",
  summary: "Lets people do something: save, send, confirm, or cancel.",
  intro: [
    {
      type: "playground",
      id: "button-playground",
      title: "Button",
      tag: "hds-button",
      controls: [
        {
          kind: "text",
          name: "content",
          label: "Label",
          value: "Save and continue",
        },
        {
          kind: "select",
          name: "variant",
          label: "Variant",
          options: BUTTON_VARIANTS,
          value: "default",
        },
        {
          kind: "select",
          name: "size",
          label: "Size",
          options: BUTTON_SIZES,
          value: "m",
        },
        {
          kind: "switch",
          name: "icon",
          label: "Icon",
          value: false,
          content: CHECK_ICON,
        },
        { kind: "switch", name: "loading", label: "Loading", value: false },
        { kind: "switch", name: "disabled", label: "Disabled", value: false },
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
              title: "Use a button to",
              items: [
                "submit or save a form",
                "open a dialog",
                "change something on the current page",
                "start, pause, or cancel a task",
              ],
            },
            {
              tone: "dont",
              title: "Use something else to",
              items: [
                "go to another page: use a link",
                "turn a setting on or off: use a switch",
                "pick from a set of options: use radios or a select",
                "offer several actions in a small space: use a dropdown menu",
              ],
            },
          ],
        },
        {
          type: "text",
          text: "Links and buttons behave differently. A link can be opened in a new tab, bookmarked, and copied. If any of those make sense for the action, it is a link.",
        },
      ],
    },
    {
      id: "variants",
      title: "Variants",
      blocks: [
        {
          type: "text",
          text: "Give each page one main action. When everything is loud, people have to read every button to find the one they need.",
        },
        {
          type: "demo",
          id: "button-variants",
          title: "Button variants",
          html: variants
            .map(({ option, label }) =>
              option === "default"
                ? `<hds-button>${label}</hds-button>`
                : `<hds-button variant="${option}">${label}</hds-button>`,
            )
            .join("\n"),
        },
        {
          type: "table",
          caption: "Choosing a variant",
          columns: ["Variant", "Use it for"],
          rows: variants.map(({ option, use }) => [`\`${option}\``, use]),
        },
        {
          type: "text",
          text: "Color is a hint, not the message. The label must make sense to someone who cannot see the color.",
        },
      ],
    },
    {
      id: "sizes",
      title: "Sizes",
      blocks: [
        {
          type: "demo",
          id: "button-sizes",
          title: "Button sizes",
          html: sizes
            .map(({ option, label }) =>
              option === "m"
                ? `<hds-button>${label}</hds-button>`
                : `<hds-button size="${option}">${label}</hds-button>`,
            )
            .join("\n"),
        },
        {
          type: "table",
          caption: "Choosing a size",
          columns: ["Size", "Use it for"],
          rows: sizes.map(({ option, use }) => [`\`${option}\``, use]),
        },
      ],
    },
    {
      id: "states",
      title: "States",
      blocks: [
        {
          type: "demo",
          id: "button-states",
          title: "Button states",
          html: [
            "<hds-button>Send application</hds-button>",
            '<hds-button loading loading-label="Sending…">Send application</hds-button>',
            "<hds-button disabled>Send application</hds-button>",
          ].join("\n"),
        },
        { type: "heading", text: "Loading" },
        {
          type: "text",
          text: "Add `loading` when the action takes long enough to notice, and remove it when the action finishes. The button keeps its width, ignores further presses, and shows `loading-label`. Say what is happening: “Sending…” is better than “Loading…”.",
        },
        { type: "heading", text: "Disabled" },
        {
          type: "text",
          text: "Avoid disabling a submit button until a form is complete. People cannot tell what is missing, and keyboard users cannot reach the button to find out. Keep it enabled and explain the errors after they press it.",
        },
      ],
    },
    {
      id: "wording",
      title: "Wording",
      blocks: [
        {
          type: "list",
          items: [
            "Start with a verb that says what will happen.",
            "Use sentence case and leave out the full stop.",
            "Keep it to a few words, and let long labels wrap instead of cutting them off.",
            "Match the words on the page. If the heading says “Cancel your claim”, the button does too.",
          ],
        },
        {
          type: "table",
          caption: "Better button labels",
          columns: ["Write", "Avoid", "Why"],
          rows: [
            [
              "Send application",
              "Submit",
              "“Submit” describes the form, not what the person is doing.",
            ],
            [
              "Delete account",
              "Yes",
              "The label has to make sense when it is read on its own.",
            ],
            [
              "Save and continue",
              "Next",
              "People need to know their answers are kept.",
            ],
          ],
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
          caption: "Keys the button responds to",
          columns: ["Key", "What it does"],
          rows: [
            [
              "Tab",
              "Moves focus to the button. Disabled buttons are skipped; loading buttons are not.",
            ],
            ["Enter", "Presses the button."],
            ["Space", "Presses the button when the key is released."],
          ],
        },
        { type: "heading", text: "Focus" },
        {
          type: "text",
          text: "Keyboard focus draws a 2px outline, set 2px away from the button, in `--hds-color-focus`. Do not remove it. Leave room around the button so nothing clips it.",
        },
        { type: "heading", text: "Loading" },
        {
          type: "text",
          text: "A loading button stays focusable, so nobody loses their place. It sets `aria-busy` and `aria-disabled`, and announces `loading-label` through a polite live region.",
        },
        { type: "heading", text: "What you need to do" },
        {
          type: "list",
          items: [
            "Add `aria-label` when the button only has an icon.",
            "If you add `aria-label` to a button with visible text, start it with that same text so voice control still works.",
            'Hide decorative icons with `aria-hidden="true"`.',
            "Set `aria-expanded` or `aria-pressed` yourself when your script opens something or toggles a state.",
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
              values(BUTTON_VARIANTS),
              "`default`",
              "Sets the look.",
            ],
            [
              "`size`",
              values(BUTTON_SIZES),
              "`m`",
              "Sets the height and padding.",
            ],
            [
              "`type`",
              values(BUTTON_TYPES),
              "`button`",
              "`submit` sends the form it is in; `reset` clears it.",
            ],
            [
              "`disabled`",
              "Present or absent",
              "Absent",
              "Turns the button off. A disabled `fieldset` does the same.",
            ],
            [
              "`loading`",
              "Present or absent",
              "Absent",
              "Shows a spinner and ignores presses.",
            ],
            [
              "`loading-label`",
              "Text",
              "`Loading…`",
              "Shown and announced while loading.",
            ],
            [
              "`name`, `value`",
              "Text",
              "None",
              "Sent with the form when this button submits it.",
            ],
            [
              "`command`, `commandfor`",
              "A command and an element id",
              "None",
              "Controls another element, such as opening a dialog with `--show-modal`.",
            ],
            [
              "`aria-label`, `aria-pressed`, `aria-expanded`, `aria-haspopup`",
              "As in ARIA",
              "None",
              "Passed to the native button inside.",
            ],
          ],
        },
        {
          type: "table",
          caption: "Slots",
          columns: ["Slot", "What goes in it"],
          rows: [
            ["Default", "The label."],
            ["`start`", "An icon before the label."],
            ["`end`", "An icon after the label."],
          ],
        },
        {
          type: "text",
          text: "Listen for the normal `click` event. It does not reach your listeners while the button is disabled or loading.",
        },
      ],
    },
  ],
};
