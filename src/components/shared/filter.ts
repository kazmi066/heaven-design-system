/** Lets "Cote" find "Côte", whatever the case. */
export const normalize = (text: string): string =>
  text
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "")
    .replace(/\s+/g, " ")
    .trim()
    .toLowerCase();

/** True when every word of an already normalized query is in the text. */
export const matches = (text: string, query: string): boolean => {
  const haystack = normalize(text);
  return query.split(" ").every((word) => haystack.includes(word));
};

export const countMessage = (template: string, count: number): string =>
  template.replace("{n}", String(count));
