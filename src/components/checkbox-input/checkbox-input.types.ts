export interface CheckboxInputState {
  label: string;
  hint: string;
  name: string;
  value: string;
  ariaLabel: string;
  errorMessage: string;
  disabled: boolean;
  required: boolean;
}

export interface CheckboxInputTemplateIds {
  controlId: string;
  hintId: string;
  errorId: string;
}

export type CheckboxInputTemplateArgs = Partial<CheckboxInputTemplateIds>;

export type CheckboxInputStoryArgs = Partial<CheckboxInputState> & {
  checked?: boolean;
  indeterminate?: boolean;
};
