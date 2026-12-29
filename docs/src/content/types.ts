import type { Playground } from "../lib/demo";

interface DemoLayout {
  /** Gives the component the full width, for fields and other blocks. */
  wide?: boolean;
  /** Leaves room for a dialog, menu, or list that opens. */
  tall?: boolean;
}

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
  | ({ type: "demo"; id: string; title: string; html: string } & DemoLayout)
  | ({ type: "playground"; id: string; title: string } & Playground &
      DemoLayout);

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
