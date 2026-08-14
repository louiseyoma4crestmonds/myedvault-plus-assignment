export interface LearnerRecentActivityStatusColumnProps {
  activities: Array<{
    id?: number;
    status: string;
    [key: string]: any; // Allow other properties
  }>;
}
