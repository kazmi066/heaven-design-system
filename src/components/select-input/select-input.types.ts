export interface SelectOption {
  value: string;
  label: string;
  disabled?: boolean;
  selected?: boolean;
}

export interface SelectOptgroup {
  kind: "group";
  label: string;
  disabled?: boolean;
  options: SelectOption[];
}

export interface SelectDivider {
  kind: "divider";
}

export interface SelectOptionItem extends SelectOption {
  kind: "option";
}

export type SelectEntry = SelectOptionItem | SelectOptgroup | SelectDivider;

export interface SelectInputState {
  label: string;
  hint: string;
  name: string;
  placeholder: string;
  autocomplete: string;
  ariaLabel: string;
  errorMessage: string;
  entries: SelectEntry[];
  disabled: boolean;
  required: boolean;
}

export interface SelectInputTemplateIds {
  controlId: string;
  hintId: string;
  errorId: string;
}

export type SelectInputTemplateArgs = Partial<SelectInputTemplateIds>;

export type SelectInputStoryArgs = Partial<
  Omit<SelectInputState, "entries">
> & {
  options?: SelectOption[];
  value?: string;
};
