import { useEffect, useState } from "react";
import AssignmentColumnHeading from "@/atoms/AssignmentColumnHeading";
import AssignmentItem from "@/atoms/AssignmentItem/AssignmentItem";
import styles from "./NumberOfAssignment.module.css";
import {
  AssignmentCount,
  NumberOfAssignmentProps,
} from "./NumberOfAssignment.types";

export default function NumberOfAssignment({
  assignments = [],
  onSortClick,
  sortDirection,
}: NumberOfAssignmentProps): JSX.Element {
  const [assignmentCounts, setAssignmentCounts] = useState<AssignmentCount[]>(
    []
  );

  useEffect(() => {
    const courseCountMap = new Map<string, AssignmentCount>();

    if (assignments && assignments.length > 0) {
      assignments.forEach((assignment) => {
        if (!courseCountMap.has(assignment.course)) {
          courseCountMap.set(assignment.course, {
            id: assignment.id,
            total_assignments_for_course:
              assignment.total_assignments_for_course || 0,
            course: assignment.course,
          });
        }
      });
    }

    setAssignmentCounts(Array.from(courseCountMap.values()));
  }, [assignments]);

  return (
    <div className={styles.style1}>
      <AssignmentColumnHeading
        title="number of assignments"
        mobileTitle="No. of assignment"
        iconSrc="/icons/caret-sort.svg"
        onSortClick={onSortClick}
        sortDirection={sortDirection}
        mobileJustifyEnd
      />
      <div className={styles.style2}>
        {assignmentCounts.length > 0 ? (
          assignmentCounts.map((count) => (
            <AssignmentItem
              key={count.id}
              hoverable={false}
              label={count.total_assignments_for_course.toString()}
              mobileAlign="center"
            />
          ))
        ) : (
          <div className={styles.empty} />
        )}
      </div>
    </div>
  );
}
