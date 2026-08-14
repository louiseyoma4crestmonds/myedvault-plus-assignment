export interface StatusHistoryProps {
  assignmentId?: number;
  trainerEmail?: string;
  learnerEmail?: string;
  learnerId?: number;
  onRefresh: (fetchStatusHistory: () => Promise<void>) => void;
}

export interface StatusHistoryData {
  id: number;
  assignment: number;
  assignment_title: string;
  learner: number;
  learner_email: string;
  updated_by: number;
  trainer_email: string;
  previous_status: number;
  previous_status_name: string;
  new_status: number;
  new_status_name: string;
  updated_at: string;
}
