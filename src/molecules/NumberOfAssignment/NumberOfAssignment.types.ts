export interface AssignmentCount {
  id: number;
  total_assignments_for_course: number;
  course: string;
}

export interface NumberOfAssignmentProps {
  assignments?: AssignmentCount[];
  onSortClick?: () => void;
  sortDirection?: "asc" | "desc";
}
