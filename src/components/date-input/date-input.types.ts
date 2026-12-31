export type DateInputOrder = "dmy" | "mdy" | "ymd";

export type DatePart = "day" | "month" | "year";

export interface DateInputState {
  label: string;
  hint: string;
  partLabels: Record<DatePart, string>;
  parts: readonly DatePart[];
  autocomplete: string;
  message: string;
  disabled: boolean;
  required: boolean;
}

export interface DateInputStoryArgs {
  label?: string;
  hint?: string;
  name?: string;
  value?: string;
  order?: DateInputOrder;
  errorMessage?: string;
  disabled?: boolean;
  required?: boolean;
}
