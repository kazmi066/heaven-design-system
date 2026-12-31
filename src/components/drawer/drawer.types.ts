import type { DRAWER_SIDES } from "./drawer.constants.js";

export type DrawerSide = (typeof DRAWER_SIDES)[number];

export interface DrawerStoryArgs {
  heading?: string;
  side?: DrawerSide;
  closeLabel?: string;
}
