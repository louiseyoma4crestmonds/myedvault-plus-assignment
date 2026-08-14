import React from "react";
import AssignmentColumnHeading from "@/atoms/AssignmentColumnHeading";
import AssignmentItem from "@/atoms/AssignmentItem/AssignmentItem";
import { RecentActivityDateTimeColumnProps } from "./RecentActivityDateTimeColumn.types";
import styles from "./RecentActivityDateTimeColumn.module.css";

export default function RecentActivityDateTimeColumn({
  activities,
  onSortClick,
  sortDirection,
}: RecentActivityDateTimeColumnProps): JSX.Element {
  return (
    <div className={styles.style1}>
      <AssignmentColumnHeading
        title="Date & time"
        iconSrc="/icons/caret-sort.svg"
        onSortClick={onSortClick}
        sortDirection={sortDirection}
      />
      {activities.map((activity) => (
        <AssignmentItem
          key={activity.id}
          hoverable={false}
          label={activity.date}
          className={styles.dateTimeItem}
        />
      ))}
    </div>
  );
}
