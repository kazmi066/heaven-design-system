const ENTITIES: Record<string, string> = {
  "&": "&amp;",
  "<": "&lt;",
  ">": "&gt;",
  '"': "&quot;",
};

export const escapeHtml = (text: string): string =>
  text.replace(/[&<>"]/g, (character) => ENTITIES[character] ?? character);

export const inline = (text: string): string =>
  escapeHtml(text).replace(/`([^`]+)`/g, "<code>$1</code>");

export const highlight = (html: string): string =>
  escapeHtml(html).replace(
    /(&lt;\/?)([\w-]+)([\s\S]*?)(\/?&gt;)/g,
    (_match, open: string, tag: string, attributes: string, close: string) => {
      const colored = attributes.replace(
        /([\w-]+)(=)?(&quot;[\s\S]*?&quot;)?/g,
        (_attribute, name: string, equals = "", value = "") =>
          `<span class="docs-code__name">${name}</span>${equals}${
            value ? `<span class="docs-code__value">${value}</span>` : ""
          }`,
      );

      return `${open}<span class="docs-code__tag">${tag}</span>${colored}${close}`;
    },
  );
