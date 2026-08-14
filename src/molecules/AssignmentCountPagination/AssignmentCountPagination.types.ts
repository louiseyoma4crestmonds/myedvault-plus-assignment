export interface AssignmentCountPaginationProps {
  count: number;
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  itemsPerPage: number;
  label?: string;
  onItemsPerPageChange?: (n: number) => void;
  hideItemsPerPage?: boolean;
  centerOnMobile?: boolean;
}
