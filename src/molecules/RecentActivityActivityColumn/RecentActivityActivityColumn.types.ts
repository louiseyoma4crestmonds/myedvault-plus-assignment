import { RecentActivityItem } from "../RecentActivityDateTimeColumn/RecentActivityDateTimeColumn.types";

export interface RecentActivityActivityColumnProps {
  activities: RecentActivityItem[];
  onSortClick?: () => void;
  sortDirection?: "asc" | "desc";
}
