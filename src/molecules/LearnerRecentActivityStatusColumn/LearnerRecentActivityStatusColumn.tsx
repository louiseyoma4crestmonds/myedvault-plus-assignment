import AssignmentColumnHeading from "@/atoms/AssignmentColumnHeading";
import StatusItem from "@/atoms/StatusItem";
import { Status } from "@/atoms/StatusItem/StatusItem";
import { LearnerRecentActivityStatusColumnProps } from "./LearnerRecentActivityStatusColumn.types";
import styles from "./LearnerRecentActivityStatusColumn.module.css";

export default function LearnerRecentActivityStatusColumn({
  activities,
}: LearnerRecentActivityStatusColumnProps): JSX.Element {
  const handleSort = () => {};

  return (
    <div className={styles.container}>
      <AssignmentColumnHeading
        title="Status"
        iconSrc="/icons/caret-sort.svg"
        onSortClick={handleSort}
        align="middle"
      />

      {activities && activities.length > 0 ? (
        activities.map((activity) => (
          <StatusItem
            key={activity.id || activity.status}
            hoverable={false}
            align="center"
            status={activity.status as Status}
            label={activity.status}
          />
        ))
      ) : (
        <div className={styles.empty}>No status information available.</div>
      )}
    </div>
  );
}
