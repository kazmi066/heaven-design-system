import { create } from "storybook/theming/create";

export default create({
  base: "light",

  brandTitle: "Heaven Design System",
  brandUrl: "/",
  brandTarget: "_self",

  colorPrimary: "#1f1e1c",
  colorSecondary: "#8d2e1a",

  appBg: "#f8f7f4",
  appContentBg: "#ffffff",
  appPreviewBg: "#f8f7f4",
  appBorderColor: "#d9d7d2",
  appBorderRadius: 8,

  textColor: "#1f1e1c",
  textInverseColor: "#ffffff",
  textMutedColor: "#54524e",

  barTextColor: "#54524e",
  barSelectedColor: "#8d2e1a",
  barHoverColor: "#8d2e1a",
  barBg: "#ffffff",

  inputBg: "#ffffff",
  inputBorder: "#6d6c67",
  inputTextColor: "#1f1e1c",
  inputBorderRadius: 6,

  fontBase:
    '"Atkinson Hyperlegible Next", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Arial, sans-serif',
  fontCode:
    '"JetBrains Mono", "Fira Code", "Droid Sans Mono", "Courier New", monospace',
});
