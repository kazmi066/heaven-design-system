export type AlertVariant = "info" | "success" | "warning" | "danger";

export interface AlertState {
  dismissible: boolean;
  closeLabel: string;
}

export interface AlertStoryArgs {
  variant?: AlertVariant;
  heading?: string;
  message?: string;
  dismissible?: boolean;
  closeLabel?: string;
}
