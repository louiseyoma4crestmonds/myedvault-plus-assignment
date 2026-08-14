import AssignmentColumnHeading from "@/atoms/AssignmentColumnHeading";
import AssignmentItem from "@/atoms/AssignmentItem";
import { truncate } from "@/helpers/truncate";
import { useScreenSize } from "@/hooks/screenSize";
import styles from "./LearnerAssignmentColumn.module.css";
import { LearnerAssignmentColumnProps } from "./LearnerAssignmentCoulmn.types";

export default function LearnerAssignmentColumn({
  onItemClick,
  assignments,
  isLoading = false,
  onSortClick,
  sortDirection,
}: LearnerAssignmentColumnProps): JSX.Element {
  const { isMobile } = useScreenSize();
  return (
    <div className={styles.container}>
      <AssignmentColumnHeading
        title="Assignments"
        iconSrc="/icons/caret-sort.svg"
        onSortClick={onSortClick}
        sortDirection={sortDirection}
      />

      {isLoading ? (
        <p className={styles.message}>Loading assignments...</p>
      ) : assignments.length === 0 ? (
        <p className={styles.message}>No assignments found.</p>
      ) : (
        assignments.map((item) => {
          const handleKeyDown = (event: React.KeyboardEvent) => {
            if (event.key === "Enter" || event.key === " ") {
              event.preventDefault();
              onItemClick(item.id, item.title);
            }
          };

          return (
            <div
              key={item.id}
              className={styles.assignmentRow}
              onClick={() => onItemClick(item.id, item.title)}
              onKeyDown={handleKeyDown}
              role="button"
              tabIndex={0}
            >
              <AssignmentItem
                label={truncate(item.title, isMobile ? 30 : 28)}
                dataCy={`assignment-item-${item.id}`}
                mobileActive
              />
            </div>
          );
        })
      )}
    </div>
  );
}
