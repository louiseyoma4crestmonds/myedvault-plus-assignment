export interface DropdownOption {
  value: string;
  label: string;
}

export interface DropdownProps {
  options: DropdownOption[] | string[];
  selectedValue: string;
  onSelect: (value: string) => void;
  placeholder?: string;
  disabled?: boolean;
  className?: string;
  dropdownClassName?: string;
  width?: string;
  maxHeight?: string;
  position?: "left" | "right";
  zIndex?: number;
  dataCy?: string;
}
