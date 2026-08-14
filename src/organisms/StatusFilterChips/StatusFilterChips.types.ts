export interface StatusChip {
  id: string;
  label: string;
  count: number;
  assignments: any[];
  dataCy?: string;
  isDefault?: boolean;
}

export interface StatusFilterChipsProps {
  onChipClick?: (chipId: string, assignments: any[]) => void;
  selectedStatus?: string;
}
