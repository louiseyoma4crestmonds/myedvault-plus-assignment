import { Assignment } from "@/molecules/AssignmentColumn/AssignmentColumn.types";

export interface DeadlineProps {
  assignments: Assignment[];
  onSortClick: () => void;
  sortDirection?: "asc" | "desc";
}
