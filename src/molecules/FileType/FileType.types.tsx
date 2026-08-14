import { Status } from "@/atoms/StatusItem/StatusItem";

interface BaseSubmissionData {
  id: number;
  submission_status_name: string | Status;
  submission_details?: {
    submission_type: "file" | "url";
    file?: string; // URL to the file
    file_name?: string;
    file_extension?: string;
    file_size?: number;
    size_display?: string;
    submitted_text?: string;
    url?: string;
    url_text?: string | null;
    submitted_date?: string;
    submitted_at?: string;
    status?: string;
  };
  upload_file?: {
    file_url?: string;
    file_name?: string;
    file_size?: number | null;
    size_display?: string;
    file_extension?: string;
  } | null;
  file_extension?: string | null;
  file_name?: string | null;
  url_text?: string | null;
}

export interface SubmissionData
  extends Omit<BaseSubmissionData, "submission_details" | "upload_file"> {
  course: string;
  course_id: number;
  created_at: string;
  deadline_date: string;
  description: string;
  is_overdue: boolean;
  status: string;
  submission_count: number;
  submission_details: {
    submitted_date: string;
    submitted_at: string;
    status: string;
    submission_type: "file" | "url";
    file?: string; // URL to the file
    file_name?: string;
    file_extension?: string;
    file_size?: number;
    size_display?: string;
    submitted_text?: string;
    url?: string;
    url_text?: string | null;
  };
  tenant: number;
  title: string;
  total_assignments_for_course: number;
  upload_file: {
    file_url: string;
    file_name: string;
    file_size: number | null;
    size_display: string;
    file_extension: string;
  } | null;
}

export interface AssignmentData extends BaseSubmissionData {
  title: string;
  course: string;
  course_id: number;
  deadline_date: string;
  status: string;
}

export type FileTypeData = SubmissionData | AssignmentData;

export interface Props {
  submissions: FileTypeData[];
}
