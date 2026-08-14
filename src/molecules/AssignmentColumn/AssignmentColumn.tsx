import { useRouter } from "next/router";
import AssignmentColumnHeading from "@/atoms/AssignmentColumnHeading";
import AssignmentItem from "@/atoms/AssignmentItem/AssignmentItem";
import { truncate } from "@/helpers/truncate";
import { useScreenSize } from "@/hooks/screenSize";
import { AssignmentColumnProps } from "./AssignmentColumn.types";
import styles from "./AssignmentColumn.module.css";

const spec = "/assignment/trainer/assignment-detail";

export default function AssignmentColumn({
  assignments,
  onSortClick,
  sortDirection,
}: AssignmentColumnProps): JSX.Element {
  const router = useRouter();
  const { isMobile } = useScreenSize();
  const { id: currentId } = router.query;

  return (
    <div className={styles.style1}>
      <AssignmentColumnHeading
        title="assignments"
        iconSrc="/icons/caret-sort.svg"
        onSortClick={onSortClick}
        sortDirection={sortDirection}
      />
      {assignments.map((assignment) => {
        const isActive = isMobile && String(assignment.id) === currentId;
        const displayLabel = isMobile
          ? truncate(assignment.title, 45)
          : assignment.title;

        return (
          <AssignmentItem
            dataCy="assignment-item"
            key={assignment.id}
            href={`${spec}/${assignment.id}`}
            label={displayLabel}
            mobileActive
            className={isActive ? styles.activeItem : ""}
          />
        );
      })}
    </div>
  );
}
