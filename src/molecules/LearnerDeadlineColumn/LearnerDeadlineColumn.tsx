import AssignmentColumnHeading from "@/atoms/AssignmentColumnHeading";
import AssignmentItem from "@/atoms/AssignmentItem";
import { useScreenSize } from "@/hooks/screenSize";
import { formatToDisplayDate } from "@/helpers/dateUtils";
import styles from "./LearnerDeadlineColumn.module.css";
import { LearnerDeadlineColumnProps } from "./LearnerDeadliineColumn.types";

export default function LearnerDeadlineColumn({
  assignments,
  onSortClick,
  sortDirection,
}: LearnerDeadlineColumnProps): JSX.Element {
  const { isMobile } = useScreenSize();

  const isPastDate = (dateStr?: string | null) => {
    if (!dateStr) return false;
    try {
      const today = new Date();
      const date = new Date(dateStr);
      today.setHours(0, 0, 0, 0);
      date.setHours(0, 0, 0, 0);
      return date < today;
    } catch {
      return false;
    }
  };

  const formatDate = (dateStr?: string | null) =>
    formatToDisplayDate(dateStr || undefined, "No deadline");

  const getStatusBadgeClasses = (status: string) => {
    switch (status) {
      case "New":
        return "text-blue-500 bg-blue-100";
      case "Pending review":
        return "text-gray-800 bg-gray-100";
      case "Pending Approval":
        return "text-orange-600 bg-orange-100";
      case "Feedback provided":
        return "text-red-800 bg-red-50";
      case "Approved":
        return "text-green-600 bg-green-100";
      default:
        return "text-gray-600 bg-gray-100";
    }
  };

  return (
    <div className={styles.container}>
      <AssignmentColumnHeading
        title="Deadline"
        iconSrc="/icons/caret-sort.svg"
        onSortClick={onSortClick}
        sortDirection={sortDirection}
        mobileJustifyEnd
      />

      {assignments.map((assignment) => (
        <AssignmentItem
          key={assignment.id}
          label={
            isMobile ? (
              <div className={styles.mobileDeadlineWrapper}>
                <div
                  className={
                    isPastDate(assignment.deadline_date) ? styles.pastDate : ""
                  }
                >
                  {formatDate(assignment.deadline_date)}
                </div>
                <div className={styles.badgeWrapper}>
                  <span
                    className={`${styles.badge} ${getStatusBadgeClasses(assignment.submission_status_name)}`}
                  >
                    {assignment.submission_status_name}
                  </span>
                </div>
              </div>
            ) : (
              <span
                className={
                  isPastDate(assignment.deadline_date) ? styles.pastDate : ""
                }
              >
                {formatDate(assignment.deadline_date)}
              </span>
            )
          }
          hoverable={false}
          mobileAlign="end"
        />
      ))}
    </div>
  );
}
