export interface TimeInputState {
  label: string;
  hint: string;
  name: string;
  min: string;
  max: string;
  step: string;
  ariaLabel: string;
  errorMessage: string;
  disabled: boolean;
  readonly: boolean;
  required: boolean;
}

export type TimeInputStoryArgs = Partial<Omit<TimeInputState, "ariaLabel">> & {
  value?: string;
};
