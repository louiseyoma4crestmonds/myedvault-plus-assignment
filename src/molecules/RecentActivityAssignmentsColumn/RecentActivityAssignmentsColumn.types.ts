import { RecentActivityItem } from "../RecentActivityDateTimeColumn/RecentActivityDateTimeColumn.types";

export interface RecentActivityAssignmentsColumnProps {
  activities: RecentActivityItem[];
  onSortClick?: () => void;
  sortDirection?: "asc" | "desc";
  onAssignmentClick?: (id: number) => void;
}
