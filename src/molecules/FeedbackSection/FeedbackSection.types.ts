export interface FeedbackSectionProps {
  feedbacks?: {
    author: string;
    type: "Feedback" | "Comment";
    date: string;
    text: string;
    is_action_needed?: boolean;
  }[];
  onProvideFeedback?: () => void;
  showForm?: boolean;
  submissionStatus?: string;
}
