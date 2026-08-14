export interface CommentOnSubmissionProps {
  onShowSuccessModal?: () => void;
  onFeedbackSuccess?: () => void; // New prop for feedback success
  assignmentId?: number;
  learnerEmail?: string;
  learnerName?: string;
  trainerEmail?: string;
  onRefreshStatusHistory: (isFeedback?: boolean) => void;
  defaultActiveTab?: "comments" | "feedback";
  onFormActive?: (isActive: boolean) => void; // New prop to track form activity
  submissionStatus?: string; // New prop to check if submission is approved
}

export interface CommentData {
  id: number;
  comment_text: string;
  created_at: string;
  updated_at: string;
  is_deleted: boolean;
  trainer_first_name: string;
  trainer_last_name: string;
  trainer_email: string;
  learner_first_name: string;
  learner_last_name: string;
  learner_email: string;
  commenter_first_name: string;
  commenter_last_name: string;
  commenter_email: string;
  assignment_title: string;
}
