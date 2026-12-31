export interface NumberInputState {
  label: string;
  hint: string;
  name: string;
  min: string;
  max: string;
  step: string;
  autocomplete: string;
  ariaLabel: string;
  errorMessage: string;
  decreaseLabel: string;
  increaseLabel: string;
  disabled: boolean;
  readonly: boolean;
  required: boolean;
}

export type NumberInputStoryArgs = Partial<
  Omit<NumberInputState, "ariaLabel" | "decreaseLabel" | "increaseLabel">
> & { value?: string };
