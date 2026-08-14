export interface UrlSelectedProps {
  url?: string;
  assignmentId?: number | null;
  onBackClick?: () => void;
  onUploadClick?: () => void;
  onUploadBackendComplete?: () => void;
  onClose?: () => void;
}
