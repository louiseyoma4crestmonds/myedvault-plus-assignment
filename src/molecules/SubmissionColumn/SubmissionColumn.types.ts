export interface Assignment {
  id: number;
  submission_count: number;
}

export interface SubmissionColumnProps {
  assignments: Assignment[];
}
