export interface Assignment {
  status: any;
  id: number;
  title: string;
  deadline_date: string;
  course: string;
}

export interface ListCourseProps {
  assignments: Assignment[];
}
