export interface Assignment {
  id: number;
  title: string;
  course: string;
  course_id: number; // Make sure this exists
  deadline_date: string;
  submission_count: number;
}

export interface CourseColumnProps {
  assignments: Assignment[];
  deduplicate?: boolean;
  onSortClick?: () => void;
  sortDirection?: "asc" | "desc";
}
