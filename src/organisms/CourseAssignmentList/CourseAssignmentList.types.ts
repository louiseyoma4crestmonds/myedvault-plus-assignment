import { Status } from "@/atoms/StatusItem/StatusItem";

export interface CourseAssignmentListProps {
  onItemClick?: (assignmentId: number, label: string) => void;
  customAssignments: Assignment[];
  currentPage?: number;
  itemsPerPage?: number;
  onPageChange?: (page: number) => void;
  onItemsPerPageChange?: (itemsPerPage: number) => void;
  sortField?: string | null;
  sortDirection?: "asc" | "desc";
  onSortClick?: (field: string) => void;
}

export interface Assignment {
  id: number;
  title: string;
  course_id: number;
  course: string;
  deadline_date: string;
  submission_status_name: Status;
}
