export type CardTone = "soft" | "solid";

export interface CardStoryArgs {
  tone?: CardTone | "";
  heading?: string;
  text?: string;
  href?: string;
}
