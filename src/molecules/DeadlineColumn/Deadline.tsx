import AssignmentColumnHeading from "@/atoms/AssignmentColumnHeading";
import AssignmentItem from "@/atoms/AssignmentItem/AssignmentItem";
import { formatToDisplayDate } from "../../helpers/dateUtils";
import { DeadlineProps } from "./Deadline.types";
import styles from "./Deadline.module.css";

export default function Deadline({
  assignments,
  onSortClick,
  sortDirection,
}: DeadlineProps): JSX.Element {
  // Function to check if deadline is in the past
  const isDeadlinePassed = (deadlineDate?: string) => {
    if (!deadlineDate) return false; // If no deadline date, consider it not passed
    try {
      const deadline = new Date(deadlineDate);
      const today = new Date();
      // Set both dates to midnight for accurate comparison
      today.setHours(0, 0, 0, 0);
      deadline.setHours(0, 0, 0, 0);
      return deadline < today;
    } catch {
      return false;
    }
  };

  return (
    <div className={styles.style1}>
      <AssignmentColumnHeading
        title="deadline"
        mobileJustifyEnd
        iconSrc="/icons/caret-sort.svg"
        onSortClick={onSortClick}
        sortDirection={sortDirection}
      />
      {assignments.map((assignment) => {
        const deadlinePassed = isDeadlinePassed(assignment.deadline_date);
        const isOverdue = assignment.status === "overdue" || deadlinePassed;
        return (
          <AssignmentItem
            key={assignment.id}
            hoverable={false}
            mobileAlign="end"
            label={formatToDisplayDate(assignment.deadline_date)}
            className={isOverdue ? "text-red-500" : ""}
          />
        );
      })}
    </div>
  );
}
