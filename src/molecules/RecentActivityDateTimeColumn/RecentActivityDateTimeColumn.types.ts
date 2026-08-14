export interface RecentActivityItem {
  id: number;
  date: string;
  activity: string;
  assignment: string;
  course: string;
  course_id: number;
  status: string;
  deadline: string;
}

export interface RecentActivityDateTimeColumnProps {
  activities: RecentActivityItem[];
  onSortClick?: () => void;
  sortDirection?: "asc" | "desc";
}
