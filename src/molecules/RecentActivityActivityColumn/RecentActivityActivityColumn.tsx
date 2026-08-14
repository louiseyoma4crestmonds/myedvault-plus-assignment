import React from "react";
import AssignmentColumnHeading from "@/atoms/AssignmentColumnHeading";
import AssignmentItem from "@/atoms/AssignmentItem/AssignmentItem";
import { RecentActivityActivityColumnProps } from "./RecentActivityActivityColumn.types";
import styles from "./RecentActivityActivityColumn.module.css";

export default function RecentActivityActivityColumn({
  activities,
  onSortClick,
  sortDirection,
}: RecentActivityActivityColumnProps): JSX.Element {
  return (
    <div className={styles.style1}>
      <AssignmentColumnHeading
        title="Activity"
        iconSrc="/icons/caret-sort.svg"
        onSortClick={onSortClick}
        sortDirection={sortDirection}
      />
      {activities.map((activity) => (
        <AssignmentItem
          key={activity.id}
          hoverable={false}
          label={activity.activity}
          className={styles.activityItem}
        />
      ))}
    </div>
  );
}
