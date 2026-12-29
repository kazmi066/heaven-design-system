import type { ButtonSize, ButtonType, ButtonVariant } from "./button.types.js";

export const BUTTON_VARIANTS = [
  "default",
  "soft",
  "secondary",
  "ghost",
  "success",
  "danger",
  "warning",
  "info",
] as const satisfies readonly ButtonVariant[];

export const BUTTON_SIZES = [
  "s",
  "m",
  "l",
] as const satisfies readonly ButtonSize[];

export const BUTTON_TYPES = [
  "button",
  "submit",
  "reset",
] as const satisfies readonly ButtonType[];
