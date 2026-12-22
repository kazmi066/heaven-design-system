export type DialogClosedBy = "any" | "closerequest" | "none" | "";

export interface DialogState {
  heading: string;
  closeLabel: string;
  ariaLabel: string;
  closedBy: DialogClosedBy;
}

export type DialogTemplateArgs = Partial<DialogState>;

export interface DialogStoryArgs extends DialogTemplateArgs {
  message?: string;
}
