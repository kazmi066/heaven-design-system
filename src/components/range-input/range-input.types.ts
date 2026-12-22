export interface RangeInputState {
  label: string;
  hint: string;
  name: string;
  value: string;
  min: string;
  max: string;
  step: string;
  minLabel: string;
  maxLabel: string;
  unit: string;
  ariaLabel: string;
  ariaValuetext: string;
  errorMessage: string;
  disabled: boolean;
}

export interface RangeInputTemplateIds {
  controlId: string;
  hintId: string;
  errorId: string;
}

export type RangeInputTemplateArgs = Partial<RangeInputTemplateIds>;

export type RangeInputStoryArgs = Partial<RangeInputState>;
