export interface SubmissionData {
  id: number;
  assignment: number;
  learner: number;
  trainer_email: string;
  file: string;
  file_name: string;
  file_size: number;
  url_text: string | null;
  submission_status: {
    id: number;
    name: string;
  };
  submitted_date: string;
  submitted: string;
  updated_at: string;
  is_deleted: boolean;
}

export interface LearnerUploadFileSubmissionProps {
  onBackClick: () => void;
  onSubmitClick: () => void;
  assignmentId?: number | null;
  submissionId?: number | null;
  submissionData?: SubmissionData | null;
  onUploadBackendComplete?: () => void;
  onClose?: () => void;
  submittedFile?: {
    file: string | null;
    file_name: string | null;
    file_size: number;
  } | null;
}
