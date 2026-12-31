export interface FieldsetState {
  label: string;
  hint: string;
  errorMessage: string;
}

export type FieldsetStoryArgs = Partial<FieldsetState> & {
  inline?: boolean;
  required?: boolean;
};
