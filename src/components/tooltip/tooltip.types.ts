import type { TOOLTIP_PLACEMENTS } from "./tooltip.constants.js";

export type TooltipPlacement = (typeof TOOLTIP_PLACEMENTS)[number];

export interface TooltipStoryArgs {
  text?: string;
  placement?: TooltipPlacement;
}
