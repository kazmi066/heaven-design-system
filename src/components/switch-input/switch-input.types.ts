export interface SwitchInputState {
  label: string;
  name: string;
  value: string;
  ariaLabel: string;
  errorMessage: string;
  checked: boolean;
  disabled: boolean;
  required: boolean;
}

export interface SwitchInputTemplateIds {
  controlId: string;
  labelId: string;
  errorId: string;
}

export type SwitchInputTemplateArgs = Partial<SwitchInputState> &
  Partial<SwitchInputTemplateIds>;

export type SwitchInputStoryArgs = Partial<SwitchInputState>;
