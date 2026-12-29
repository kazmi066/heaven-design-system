export interface DropdownMenuStoryItem {
  label: string;
  href?: string;
  danger?: boolean;
  disabled?: boolean;
}

export interface DropdownMenuStoryArgs {
  label?: string;
  disabled?: boolean;
  items?: DropdownMenuStoryItem[];
}
