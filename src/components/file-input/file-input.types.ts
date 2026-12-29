export interface FileInputState {
  label: string;
  hint: string;
  name: string;
  accept: string;
  multiple: boolean;
  ariaLabel: string;
  errorMessage: string;
  disabled: boolean;
  required: boolean;
}

export interface FileInputTemplateIds {
  controlId: string;
  hintId: string;
  errorId: string;
}

export type FileInputTemplateArgs = Partial<FileInputTemplateIds>;

export type FileInputStoryArgs = Partial<Omit<FileInputState, "ariaLabel">>;
