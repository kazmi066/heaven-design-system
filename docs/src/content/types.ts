import type { Playground } from "../lib/demo";

/** `text` fields accept `code` in backticks and nothing else. */
export type Block =
  | { type: "text"; text: string }
  | { type: "heading"; text: string }
  | { type: "list"; items: string[] }
  | {
      type: "compare";
      columns: { tone: "do" | "dont"; title: string; items: string[] }[];
    }
  | { type: "table"; caption: string; columns: string[]; rows: string[][] }
  | { type: "demo"; id: string; title: string; html: string }
  | ({ type: "playground"; id: string; title: string } & Playground);

export interface Section {
  id: string;
  title: string;
  blocks: Block[];
}

export interface ComponentDoc {
  slug: string;
  title: string;
  tag: string;
  summary: string;
  intro: Block[];
  sections: Section[];
}
