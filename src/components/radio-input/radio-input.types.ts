export interface RadioInputState {
  label: string;
  hint: string;
  name: string;
  value: string;
  ariaLabel: string;
  errorMessage: string;
  quiet: boolean;
  disabled: boolean;
  required: boolean;
}

export interface RadioInputTemplateIds {
  controlId: string;
  hintId: string;
  errorId: string;
}

export type RadioInputTemplateArgs = Partial<RadioInputTemplateIds>;

export type RadioInputStoryArgs = Partial<RadioInputState> & {
  checked?: boolean;
};
