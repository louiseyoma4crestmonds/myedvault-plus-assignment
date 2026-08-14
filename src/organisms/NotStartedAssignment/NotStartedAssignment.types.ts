import { Status } from "@/atoms/StatusItem/StatusItem";

export interface AssignmentColumnsContainerProps {
  onItemClick?: (assignmentId: number, label: string) => void;
  showCourseColumn?: boolean;
  customAssignments?: Assignment[];
  searchValue?: string;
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
}
