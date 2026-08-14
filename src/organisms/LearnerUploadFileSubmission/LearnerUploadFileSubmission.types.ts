export interface LearnerUploadFileSubmissionProps {
  onBackClick: () => void;
  onSubmitClick: () => void;
  assignmentId?: number | null;
  onUploadBackendComplete?: () => void;
  onClose?: () => void;
}
