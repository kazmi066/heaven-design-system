export type ButtonVariant =
  | "default"
  | "soft"
  | "secondary"
  | "ghost"
  | "success"
  | "danger"
  | "warning"
  | "info";

export type ButtonSize = "s" | "m" | "l";

export type ButtonType = "button" | "submit" | "reset";

export interface ButtonState {
  type: ButtonType;
  disabled: boolean;
  loading: boolean;
  loadingLabel: string;
  ariaLabel: string;
  ariaPressed: string;
  ariaExpanded: string;
  ariaHaspopup: string;
}

export type ButtonTemplateArgs = Partial<ButtonState>;

export interface ButtonStoryArgs extends ButtonTemplateArgs {
  variant?: ButtonVariant;
  size?: ButtonSize;
  icon?: boolean;
  label?: string;
}
