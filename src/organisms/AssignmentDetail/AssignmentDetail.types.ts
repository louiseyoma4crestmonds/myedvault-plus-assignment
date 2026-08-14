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
  id: number;
  course: string;
  status: string;
  title: string;
  description: string;
  deadline_date: string;
  upload_file?: FileDetails;
}

export interface AssignmentDetailProps {
  onDeleteClick: () => void;
  assignment: AssignmentDetailsData;
}
