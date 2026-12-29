import tokens from "../../../src/css/tokens.css?raw";
import { humanize } from "./site";

/**
 * Read from the token file, so a new palette appears here by itself.
 * The build minifies the file first and may drop the quotes.
 */
const names = new Set(
  [...tokens.matchAll(/\[data-palette=["']?([\w-]+)["']?\]/g)].map(
    ([, name]) => name!,
  ),
);

export const palettes = [
  { value: "default", label: "Default" },
  ...[...names].map((name) => ({ value: name, label: humanize(name) })),
];
