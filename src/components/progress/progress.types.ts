export interface ProgressState {
  label: string;
  value: number | null;
  max: number;
  valueText: string;
}

export interface ProgressStoryArgs {
  label?: string;
  value?: number;
  max?: number;
  valueText?: string;
}
