import AssignmentColumnHeading from "@/atoms/AssignmentColumnHeading";
import AssignmentItem from "@/atoms/AssignmentItem/AssignmentItem";
import styles from "./SubmissionColumn.module.css";

import { SubmissionColumnProps } from "./SubmissionColumn.types";

export default function SubmissionColumn({
  assignments,
}: SubmissionColumnProps): JSX.Element {
  return (
    <div className={styles.style1}>
      <AssignmentColumnHeading title="submissions" />
      {assignments.map((assignment) => (
        <AssignmentItem
          key={assignment.id}
          hoverable={false}
          label={assignment.submission_count?.toString() || "0"}
        />
      ))}
    </div>
  );
}
