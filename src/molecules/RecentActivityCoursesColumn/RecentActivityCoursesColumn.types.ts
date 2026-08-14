import { RecentActivityItem } from "../RecentActivityDateTimeColumn/RecentActivityDateTimeColumn.types";

export interface RecentActivityCoursesColumnProps {
  activities: RecentActivityItem[];
  onSortClick?: () => void;
  sortDirection?: "asc" | "desc";
  onItemClick?: (label: string) => void;
}
