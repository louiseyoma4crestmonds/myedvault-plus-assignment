export interface Assignment {
  id: number;
  title: string;
}

export interface LearnerAssignmentColumnProps {
  onItemClick: (assignmentId: number, label: string) => void;
  assignments: Assignment[];
  isLoading?: boolean;
  onSortClick?: () => void;
  sortDirection?: "asc" | "desc";
}
