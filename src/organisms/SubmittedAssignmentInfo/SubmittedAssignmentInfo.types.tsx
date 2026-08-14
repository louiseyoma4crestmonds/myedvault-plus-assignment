export interface SubmissionData {
  id: number;
  submission_status_name: string;
  file: string | null;
  url_text: string | null;
  submitted_date: string;
  file_size: string;
  submitted: string;
  is_deleted: boolean;
  assignment: number;
  learner: number;
  Submission_status: number;
  learner_name: string;
  first_submitted_date: string;
  updated_date: string;
  file_extension: string | null;
  file_name: string | null;
  isNew?: boolean;
}

export interface Props {
  submission: SubmissionData | null;
}
