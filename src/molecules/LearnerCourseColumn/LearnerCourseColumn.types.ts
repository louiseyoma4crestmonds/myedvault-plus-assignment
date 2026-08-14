export interface Assignment {
  id: number;
  course: string;
  course_id: number;
}

export interface LearnerCourseColumnProps {
  assignments: Assignment[];
  onSortClick?: () => void;
  sortDirection?: "asc" | "desc";
}
