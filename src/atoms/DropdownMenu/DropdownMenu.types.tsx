export interface DropdownMenuProps {
  items: Array<{
    value: string;
    label: string;
  }>;
  activeValue?: string;
  onSelect: (value: string) => void;
  className?: string;
  itemClassName?: string;
  testIdPrefix?: string;
}
