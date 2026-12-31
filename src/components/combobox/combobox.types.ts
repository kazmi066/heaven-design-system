export interface ComboboxOption {
  value: string;
  label: string;
  disabled: boolean;
}

export interface ComboboxState {
  label: string;
  hint: string;
  name: string;
  placeholder: string;
  autocomplete: string;
  ariaLabel: string;
  errorMessage: string;
  problem: string;
  emptyLabel: string;
  disabled: boolean;
  required: boolean;
}

export interface ComboboxStoryArgs {
  label?: string;
  hint?: string;
  value?: string;
  placeholder?: string;
  errorMessage?: string;
  disabled?: boolean;
  required?: boolean;
}
