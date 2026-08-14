import AssignmentColumnHeading from "@/atoms/AssignmentColumnHeading";
import AssignmentItem from "@/atoms/AssignmentItem/AssignmentItem";
import { truncate } from "@/helpers/truncate";
import { useScreenSize } from "@/hooks/screenSize";
import styles from "./CourseColumn.module.css";
import { CourseColumnProps } from "./CourseColumn.types";

const spec = "/assignment/trainer/course-assignment";

export default function CourseColumn({
  assignments,
  deduplicate = false,
  onSortClick,
  sortDirection,
}: CourseColumnProps): JSX.Element {
  const { isMobile } = useScreenSize();
  // Process assignments directly without type assertions
  const processedCourses = deduplicate
    ? assignments.filter(
        (assignment, index, self) =>
          index === self.findIndex((a) => a.course === assignment.course)
      )
    : assignments;

  return (
    <div className={styles.style1}>
      <AssignmentColumnHeading
        title="courses"
        iconSrc="/icons/caret-sort.svg"
        onSortClick={onSortClick}
        sortDirection={sortDirection}
      />
      {processedCourses.map((assignment) => (
        <AssignmentItem
          dataCy="course-item"
          key={assignment.id}
          href={`${spec}/${assignment.course_id}`}
          label={truncate(assignment.course, isMobile ? 25 : 80)}
        />
      ))}
    </div>
  );
}
