export interface ActivityHistoryProps {
  assignmentId?: number;
  learnerEmail?: string;
  trainerEmail?: string;
}

export interface ActivityHistoryData {
  id: number;
  assignment_title: string;
  learner_email: string;
  trainer_email: string;
  action: {
    id: number;
    action_type: string;
  };
  performed_by_email: string;
  timestamp: string;
}
