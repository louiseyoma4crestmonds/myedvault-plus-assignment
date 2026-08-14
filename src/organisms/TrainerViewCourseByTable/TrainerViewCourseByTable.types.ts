export interface Assignment {
  id: number;
  title: string;
  course: string;
  course_id: number;
  deadline_date: string;
  submission_count: number;
}

export interface CourseData {
  course: string;
  course_id: number;
  assignments: Assignment[];
}
