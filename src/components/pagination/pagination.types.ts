export interface PaginationState {
  current: number;
  total: number;
  href: string;
  label: string;
  previousLabel: string;
  nextLabel: string;
  pageLabel: string;
  ofLabel: string;
}

export interface PaginationNavigateDetail {
  page: number;
  href: string;
}

export type PageItem = { kind: "page"; page: number } | { kind: "gap" };

export type PaginationTemplateArgs = Partial<PaginationState>;

export type PaginationStoryArgs = Partial<PaginationState>;
