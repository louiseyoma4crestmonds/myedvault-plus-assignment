export interface LearnerUploadSubmissionProps {
  assignmentId: number;
  onFileUploadClick: () => void;
  onUrlSubmit?: (url: string) => void;
  onClose?: () => void;
  initialUrl?: string;
}
