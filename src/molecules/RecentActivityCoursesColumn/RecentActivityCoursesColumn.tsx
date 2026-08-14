import React from "react";
import AssignmentColumnHeading from "@/atoms/AssignmentColumnHeading";
import AssignmentItem from "@/atoms/AssignmentItem/AssignmentItem";
import { RecentActivityCoursesColumnProps } from "./RecentActivityCoursesColumn.types";
import styles from "./RecentActivityCoursesColumn.module.css";

export default function RecentActivityCoursesColumn({
  activities,
  onSortClick,
  sortDirection,
}: RecentActivityCoursesColumnProps): JSX.Element {
  return (
    <div className={styles.style1}>
      <AssignmentColumnHeading
        // align="middle"
        title="Courses"
        iconSrc="/icons/caret-sort.svg"
        onSortClick={onSortClick}
        sortDirection={sortDirection}
      />
      {activities.map((activity) => (
        <AssignmentItem
          // align="center"
          key={activity.id}
          hoverable
          label={activity.course}
          className={styles.courseItem}
          href={`/assignment/learner/course-assignment/${activity.course_id}`}
        />
      ))}
    </div>
  );
}
