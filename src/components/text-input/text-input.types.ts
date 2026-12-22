export type TextInputType =
  "text" | "email" | "password" | "search" | "tel" | "url";

export interface TextInputState {
  label: string;
  hint: string;
  type: TextInputType;
  name: string;
  placeholder: string;
  autocomplete: string;
  inputmode: string;
  pattern: string;
  minlength: string;
  maxlength: string;
  enterkeyhint: string;
  autocapitalize: string;
  spellcheck: string;
  ariaLabel: string;
  errorMessage: string;
  passwordVisible: boolean;
  disabled: boolean;
  readonly: boolean;
  required: boolean;
}

export interface TextInputTemplateIds {
  controlId: string;
  hintId: string;
  errorId: string;
}

export type TextInputTemplateArgs = Partial<TextInputTemplateIds>;

export type TextInputStoryArgs = Partial<
  Omit<TextInputState, "passwordVisible">
> & { value?: string; autoSize?: boolean };
