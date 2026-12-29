import type { Block, ComponentDoc } from "../content/types";
import { defaultValues, renderElement } from "./demo";

const list = (items: readonly string[]): string =>
  items.map((item) => `- ${item}`).join("\n");

const row = (cells: readonly string[]): string =>
  `| ${cells.map((cell) => cell.replaceAll("|", "\\|")).join(" | ")} |`;

const code = (title: string, html: string): string =>
  `${title}:\n\n\`\`\`html\n${html}\n\`\`\``;

const renderBlock = (block: Block): string => {
  switch (block.type) {
    case "text":
      return block.text;
    case "heading":
      return `### ${block.text}`;
    case "list":
      return list(block.items);
    case "compare":
      return block.columns
        .map(({ title, items }) => `${title}:\n\n${list(items)}`)
        .join("\n\n");
    case "table":
      return [
        `${block.caption}:`,
        "",
        row(block.columns),
        row(block.columns.map(() => "---")),
        ...block.rows.map(row),
      ].join("\n");
    case "demo":
      return code(block.title, block.html);
    case "playground":
      return code(
        block.title,
        renderElement(block, defaultValues(block.controls)),
      );
  }
};

export const toMarkdown = (doc: ComponentDoc): string =>
  [
    `# ${doc.title}`,
    doc.summary,
    `Element: \`${doc.tag}\``,
    ...doc.intro.map(renderBlock),
    ...doc.sections.flatMap(({ title, blocks }) => [
      `## ${title}`,
      ...blocks.map(renderBlock),
    ]),
  ].join("\n\n") + "\n";
