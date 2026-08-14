export interface AssignmentOverviewCardData {
  title: string;
  value: number | string;
  percentage: string;
  percentageColor?: string;
  subtitle: string;
}

export interface LearnersAssignmentOverViewCardProps {
  cards: AssignmentOverviewCardData[];
  onViewAllAssignments?: () => void;
  "data-cy"?: string;
}
