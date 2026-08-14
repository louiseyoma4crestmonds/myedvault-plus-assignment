import AssignmentColumnHeading from "@/atoms/AssignmentColumnHeading";
import StatusItem from "@/atoms/StatusItem";
import styles from "./LearnerStatusColumn.module.css";
import { LearnerStatusColumnProps } from "./LearnerStatusColumn.types";

export default function LearnerStatusColumn({
  assignments,
  status,
}: LearnerStatusColumnProps): JSX.Element {
  const handleSort = () => {};
  return (
    <div className={styles.container}>
      <AssignmentColumnHeading
        title="Status"
        iconSrc="/icons/caret-sort.svg"
        onSortClick={handleSort}
        align="middle"
      />

      {assignments && assignments.length > 0 ? (
        assignments.map((assignment) => (
          <StatusItem
            key={assignment.id}
            hoverable={false}
            align="center"
            status={assignment.submission_status_name}
            label={assignment.submission_status_name}
          />
        ))
      ) : status ? (
        <StatusItem
          hoverable={false}
          align="center"
          status={status}
          label={status}
        />
      ) : (
        <div className={styles.empty}>No status information available.</div>
      )}
    </div>
  );
}
