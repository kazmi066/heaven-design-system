export interface DialogState {
  heading: string;
  closeLabel: string;
}

export type DialogTemplateArgs = Partial<DialogState>;

export interface DialogStoryArgs extends DialogTemplateArgs {
  message?: string;
}
