import { componentDocs } from "../content";

const base = import.meta.env.BASE_URL.replace(/\/$/, "");

export const href = (path: string): string => `${base}${path}`;

export const humanize = (name: string): string => {
  const words = name.replaceAll("-", " ");
  return words.charAt(0).toUpperCase() + words.slice(1);
};

const documented = new Set(componentDocs.map(({ slug }) => slug));

export const undocumented = Object.keys(
  import.meta.glob("../../../src/components/*/*.types.ts"),
)
  .map((path) => path.split("/").at(-2)!)
  .filter((slug) => !documented.has(slug))
  .toSorted()
  .map(humanize);
