import "../src/css/main.css";
import "./storybook.css";
import { withThemeByDataAttribute } from "@storybook/addon-themes";
import theme from "./theme.js";

/** @type { import('@storybook/html-vite').Preview } */
const preview = {
  globalTypes: {
    palette: {
      description: "Color palette",
      toolbar: {
        title: "Palette",
        icon: "paintbrush",
        dynamicTitle: true,
        items: [
          { value: "coral", title: "Coral" },
          { value: "sage", title: "Sage" },
          { value: "amber", title: "Amber" },
        ],
      },
    },
  },

  initialGlobals: { palette: "coral" },

  decorators: [
    (story, { globals }) => {
      // The theme addon sets this in an effect, which never runs for the tabs
      // stories, so set it here as well.
      document.documentElement.dataset.theme = globals.theme || "light";
      document.documentElement.dataset.palette = globals.palette;
      return story();
    },
    withThemeByDataAttribute({
      themes: {
        light: "light",
        dark: "dark",
      },
      defaultTheme: "light",
      attributeName: "data-theme",
    }),
  ],

  parameters: {
    actions: { argTypesRegex: "^on[A-Z].*" },

    controls: {
      expanded: true,
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },

    layout: "centered",

    options: {
      storySort: {
        method: "alphabetical",
        order: [
          "Welcome",
          ["Introduction", "Getting Started", "Changelog"],
          "Foundations",
          [
            "Overview",
            "Colors",
            "Typography",
            "Spacing",
            "Radius",
            "Shadows",
            "Motion",
            "Z-Index",
          ],
          "Components",
          ["Overview"],
          "Patterns",
          "*",
        ],
      },
    },

    docs: {
      theme,
      toc: { headingSelector: "h2, h3" },
      source: { language: "html", type: "dynamic" },
    },

    a11y: { test: "todo" },
  },

  tags: ["autodocs"],
};

export default preview;
export const { decorators, globalTypes, initialGlobals, parameters, tags } =
  preview;
