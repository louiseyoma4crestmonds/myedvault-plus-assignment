export type AssignmentStatus =
  | "overdue"
  | "pending"
  | "submitted"
  | "approved"
  | "rejected";

export interface Assignment {
  status: AssignmentStatus;
  id: number;
  title: string;
  course: string;
  course_id: number;
  deadline_date: string;
  submission_count: number;
}

export interface AssignmentColumnProps {
  assignments: Assignment[];
  onSortClick?: () => void;
  sortDirection?: "asc" | "desc";
}
