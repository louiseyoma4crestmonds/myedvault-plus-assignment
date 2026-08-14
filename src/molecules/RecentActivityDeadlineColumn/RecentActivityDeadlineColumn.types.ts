import { RecentActivityItem } from "../RecentActivityDateTimeColumn/RecentActivityDateTimeColumn.types";

export interface RecentActivityDeadlineColumnProps {
  activities: RecentActivityItem[];
  onSortClick?: () => void;
  sortDirection?: "asc" | "desc";
}
