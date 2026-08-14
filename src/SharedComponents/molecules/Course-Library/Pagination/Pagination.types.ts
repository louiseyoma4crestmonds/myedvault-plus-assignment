export type PaginationProps = {
  currentPage: number;
  // maxLength?: number;
  listOfItems: any;
  itemsPerPage: any;
  setCurrentPage: (arg: any) => void;
  setItemsPerPage: (arg: any) => void;
  isMobile?: boolean;
  loadUserOption: (arg: string) => void;
  loadUserOptionFromArrow?: (arg: string, arg2: number) => void;
};
