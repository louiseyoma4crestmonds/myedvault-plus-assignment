export interface AssignmentItem {
  id: number;
  title: string;
  deadline_date?: string;
  course?: string;
  status?: string;
  course_id?: number;
}

export interface CourseAssignmentsProps {
  assignments: AssignmentItem[];
  width?: "full" | "auto" | "fit" | string;
  className?: string;
  onSortClick?: () => void;
  sortDirection?: "asc" | "desc";
}
