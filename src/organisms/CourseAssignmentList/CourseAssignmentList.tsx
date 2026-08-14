import LearnerAssignmentColumn from "@/molecules/LearnerAssignmentColumn";
import LearnerDeadlineColumn from "@/molecules/LearnerDeadlineColumn";
import LearnerStatusColumn from "@/molecules/LearnerStatusColumn/LearnerStatusColumn";
import AssignmentCountPagination from "@/molecules/AssignmentCountPagination";
import styles from "./CourseAssignmentList.module.css";
import { CourseAssignmentListProps } from "./CourseAssignmentList.types";

export default function CourseAssignmentList({
  onItemClick = () => {},
  customAssignments = [],
  currentPage = 1,
  itemsPerPage = 10,
  onPageChange = () => {},
  onItemsPerPageChange = () => {},
  sortField,
  sortDirection = "asc",
  onSortClick = () => {},
}: CourseAssignmentListProps): JSX.Element {
  const totalAssignments = customAssignments.length;
  const totalPages = Math.ceil(totalAssignments / itemsPerPage);

  // Calculate paginated assignments
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const paginatedAssignments = customAssignments.slice(startIndex, endIndex);

  return (
    <>
      <div className={styles.style1}>
        <LearnerAssignmentColumn
          onItemClick={onItemClick}
          assignments={paginatedAssignments}
          onSortClick={() => onSortClick("title")}
          sortDirection={sortField === "title" ? sortDirection : undefined}
        />
        <LearnerDeadlineColumn
          assignments={paginatedAssignments}
          onSortClick={() => onSortClick("deadline")}
          sortDirection={sortField === "deadline" ? sortDirection : undefined}
        />
        <div className={styles.style2}>
          <LearnerStatusColumn assignments={paginatedAssignments} />
        </div>
      </div>
      {totalPages > 1 && (
        <AssignmentCountPagination
          count={totalAssignments}
          currentPage={currentPage}
          totalPages={totalPages}
          itemsPerPage={itemsPerPage}
          onPageChange={onPageChange}
          onItemsPerPageChange={onItemsPerPageChange}
          label="Course Assignments"
          hideItemsPerPage
          centerOnMobile
        />
      )}
    </>
  );
}
