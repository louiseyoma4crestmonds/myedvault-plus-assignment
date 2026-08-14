export type Course = {
  id: number;
  title: string;
  task_count: number;
  module_count: number;
};

export type CourseDropDownProps = {
  style?: React.CSSProperties;
  onClose: () => void;
  onSelectCourse: (courseName: string) => void;
  isMobile?: boolean;
  selectedCourse: string | null;
};
