import type { TOAST_VARIANTS } from "./toast.constants.js";

export type ToastVariant = (typeof TOAST_VARIANTS)[number];

export interface ToastOptions {
  variant?: ToastVariant;
  /** Milliseconds before it closes by itself. Without it, it stays. */
  duration?: number;
  action?: { label: string; onClick: () => void };
}

export interface ToastStoryArgs {
  message?: string;
  variant?: ToastVariant;
}
