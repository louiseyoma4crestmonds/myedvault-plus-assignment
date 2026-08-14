export interface Assignment {
  id: number;
  deadline_date?: string | null;
  submission_status_name: string;
}

export interface LearnerDeadlineColumnProps {
  assignments: Assignment[];
  onSortClick?: () => void;
  sortDirection?: "asc" | "desc";
}
