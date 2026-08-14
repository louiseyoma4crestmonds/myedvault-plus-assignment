export interface AssignmentColumnHeadingProps {
  title: string;
  mobileTitle?: string;
  iconSrc?: string;
  onSortClick?: () => void;
  sortDirection?: "asc" | "desc" | null;
  mobileJustifyEnd?: boolean;
  align?: "start" | "middle" | "end";
}
