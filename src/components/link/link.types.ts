import type { LINK_VARIANTS } from "./link.constants.js";

export type LinkVariant = (typeof LINK_VARIANTS)[number];

export interface LinkStoryArgs {
  variant?: LinkVariant;
  arrow?: boolean;
  newTab?: boolean;
  text?: string;
}
