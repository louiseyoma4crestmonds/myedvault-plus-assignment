export interface AssignmentUploadModalsProps {
  // Modal visibility states
  showUploadModal: boolean;
  showFileUploadModal: boolean;
  showUploadingModal: boolean;
  showSavingModal: boolean;
  showSuccessModal: boolean;
  // Current assignment context
  assignmentId?: number | null;

  // Event handlers
  onCloseUpload: () => void;
  onBackToUpload?: () => void;
  onFileUploadClick: () => void;
  onCloseFileUpload: () => void;
  onBackToUploadFromFile?: () => void;
  onFileUploadSubmit: () => void;
  onCloseSuccessModal: () => void;
  onUrlSubmit?: (url: string) => void;
  onUrlUploadClick?: () => void;
  onUploadProgressComplete?: () => void;
  // upload state from workflow
  uploadComplete?: boolean;
  onUploadBackendComplete?: () => void;

  // URL state
  submittedUrl?: string | null;
  showUrlSelectedModal?: boolean;
}
