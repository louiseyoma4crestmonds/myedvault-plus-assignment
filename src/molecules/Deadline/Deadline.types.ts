export interface DeadlineAssignment {
  id: number;
  deadline_date?: string;
  title: string;
  course?: string;
  status?: "overdue" | "pending" | "submitted" | "approved" | "rejected";
}

export interface DeadlineProps {
  assignments: DeadlineAssignment[];
  onSortClick?: () => void;
  sortDirection?: "asc" | "desc";
  searchTerm?: string; // If you still need this
}
