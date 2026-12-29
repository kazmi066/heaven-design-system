export interface TableState {
  scrollable: boolean;
  caption: Element | null;
}

export interface TableStoryArgs {
  caption?: string;
  pinFirstColumn?: boolean;
}
