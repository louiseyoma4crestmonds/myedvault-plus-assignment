export interface FileDetails {
  // Core properties
  url: string;

  // New API properties
  file_name?: string;
  file_extension?: string;
  file_size?: number;
  mime_type?: string;
  size_display?: string;

  // Legacy properties (for backward compatibility)
  name?: string;
  size?: string | number;
  type?: string;
  origin?: string;
  uploaded_at?: string;
}

export interface AssignmentDetailsData {
  id?: number | string;
  course: string;
  title: string;
  description: string;
  deadline_date: string;
  submission_status_name?: string;
  upload_file?: FileDetails;
}

export interface LearnerAssignmentDetailsProps {
  onUploadClick: () => void;
  assignmentDetails?: AssignmentDetailsData;
  loading?: boolean;
  onClose: () => void;
  error?: string | null;
}
