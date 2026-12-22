export type BadgeVariant =
  | "default"
  | "secondary"
  | "accent"
  | "success"
  | "danger"
  | "warning"
  | "info";

export interface BadgeStoryArgs {
  variant?: BadgeVariant;
  dot?: boolean;
  label?: string;
}
