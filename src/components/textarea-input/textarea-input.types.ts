export interface TextareaInputState {
  label: string;
  hint: string;
  name: string;
  placeholder: string;
  autocomplete: string;
  maxlength: string;
  minlength: string;
  wrap: string;
  enterkeyhint: string;
  autocapitalize: string;
  spellcheck: string;
  ariaLabel: string;
  errorMessage: string;
  rows: number;
  readonly: boolean;
  disabled: boolean;
  required: boolean;
}

export interface TextareaInputTemplateIds {
  controlId: string;
  hintId: string;
  errorId: string;
}

export type TextareaInputTemplateArgs = Partial<TextareaInputTemplateIds>;

export type TextareaInputStoryArgs = Partial<TextareaInputState> & {
  value?: string;
  autoGrow?: boolean;
};
