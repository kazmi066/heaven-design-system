export interface SwitchInputState {
  label: string;
  hint: string;
  name: string;
  value: string;
  ariaLabel: string;
  errorMessage: string;
  disabled: boolean;
  required: boolean;
}

export interface SwitchInputTemplateIds {
  controlId: string;
  hintId: string;
  errorId: string;
}

export type SwitchInputTemplateArgs = Partial<SwitchInputTemplateIds>;

export type SwitchInputStoryArgs = Partial<SwitchInputState> & {
  checked?: boolean;
};
