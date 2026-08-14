import AssignmentColumnHeading from "@/atoms/AssignmentColumnHeading";
import AssignmentItem from "@/atoms/AssignmentItem";
import styles from "./LearnerCourseColumn.module.css";
import { LearnerCourseColumnProps } from "./LearnerCourseColumn.types";

export default function LearnerCourseColumn({
  assignments,
  onSortClick,
  sortDirection,
}: LearnerCourseColumnProps): JSX.Element {
  return (
    <div className={styles.style1}>
      <AssignmentColumnHeading
        title="Courses"
        iconSrc="/icons/caret-sort.svg"
        onSortClick={onSortClick}
        sortDirection={sortDirection}
      />

      {assignments.map((assignment) => (
        <AssignmentItem
          key={assignment.id}
          href={`/assignment/learner/course-assignment/${assignment.course_id}`}
          label={assignment.course}
        />
      ))}
    </div>
  );
}
