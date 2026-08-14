import PaginationControls from "@/atoms/PaginationControls";
import ItemsPerPageSelector from "@/atoms/ItemsPerPageSelector";
import styles from "./AssignmentCountPagination.module.css";

import { AssignmentCountPaginationProps } from "./AssignmentCountPagination.types";

function AssignmentCountPagination({
  count,
  currentPage,
  totalPages,
  onPageChange,
  itemsPerPage = 10, // Set default to 10
  onItemsPerPageChange,
  label,
  hideItemsPerPage = false,
  centerOnMobile = false,
}: AssignmentCountPaginationProps & {
  onItemsPerPageChange?: (n: number) => void;
}): JSX.Element {
  // Generate options: 10, 20, 30... up to the nearest 10 above count
  // But ensure we have at least 10 as an option even if count is smaller
  const maxOption = Math.max(10, Math.ceil(count / 10) * 10);
  const itemsOptions = Array.from(
    { length: Math.min(10, Math.ceil(maxOption / 10)) },
    (_, i) => (i + 1) * 10
  ).filter((opt) => opt <= maxOption);

  return (
    <div className={styles.style1}>
      <b className={styles.style2}>
        {count} {label || "Assignments"}
      </b>

      <div className={styles.style3}>
        <ItemsPerPageSelector
          itemsPerPage={itemsPerPage}
          itemsOptions={itemsOptions}
          onItemsPerPageChange={onItemsPerPageChange}
          hideSelector={hideItemsPerPage}
        />

        <PaginationControls
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={onPageChange}
          centerOnMobile={centerOnMobile}
        />
      </div>
    </div>
  );
}

export default AssignmentCountPagination;
