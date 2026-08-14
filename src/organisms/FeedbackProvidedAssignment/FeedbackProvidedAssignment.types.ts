import { Status } from "@/atoms/StatusItem/StatusItem";

export interface AssignmentColumnsContainerProps {
  onItemClick?: (assignmentId: number, label: string) => void;
  showCourseColumn?: boolean;
  customAssignments?: Assignment[];
  searchValue?: string;
  handleSearchChange?: (value: string) => void;
  activeStatus?: string;
}

export interface Assignment {
  id: number;
  title: string;
  course_id: number;
  course: string;
  deadline_date: string;
  submission_status_name: Status;
  status: string;
  submission_details?: {
    submission_type: "file" | "url";
    file?: {
      name: string;
      type: string;
      [key: string]: any;
    };
    submitted_text?: string;
    url?: string;
  };
  upload_file?: {
    name: string;
    type: string;
    [key: string]: any;
  } | null;
  file_extension?: string | null;
  file_name?: string | null;
  url_text?: string | null;
}
