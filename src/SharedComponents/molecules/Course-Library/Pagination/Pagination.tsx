import Image from "next/image";
import { useEffect, useState } from "react";
import PaginationItems from "../../PaginationItems";
import MPagination from "../../MPagination";
import { PaginationProps } from "./Pagination.types";
import styles from "./Pagination.module.css";

function Pagination({
  currentPage,
  listOfItems,
  itemsPerPage,
  setCurrentPage,
  setItemsPerPage,
  isMobile,
  loadUserOption,
  loadUserOptionFromArrow,
}: // maxLength = 7,
PaginationProps) {
  console.log(loadUserOption, setItemsPerPage);
  const lastPage = Math.ceil(listOfItems.length / itemsPerPage);
  const [maxLength, setMaxLength] = useState(7); // State to manage maxLength

  const updateMaxLength = () => {
    setMaxLength(isMobile ? 3 : 7); // Adjust maxLength based on isMobile prop
  };

  // UseEffect to update maxLength on mount and when isMobile prop changes
  useEffect(() => {
    updateMaxLength(); // Initial call
  }, [isMobile]);

  const pages = isMobile
    ? MPagination(currentPage, lastPage, maxLength)
    : PaginationItems(currentPage, lastPage, maxLength);

  // const handleItemsPerPageChange = (event: any) => {
  //   const selectedValue = event.target.value;
  //   const newItemsPerPage = parseInt(event.target.value, 10);

  //   if (selectedValue === "all") {
  //     loadUserOption(selectedValue);
  //     setItemsPerPage(listOfItems.length);
  //   } else {
  //     loadUserOption(newItemsPerPage + "");
  //     setItemsPerPage(newItemsPerPage);
  //   }
  //   setCurrentPage(1);
  // };

  return (
    <div className={styles.paginationContainer} id="pagination">
      <div className="flex items-center mr-[10px] ">
        <p className="text-sm text-[#192435] font-normal px-2 phone:text-xs ">
          Showing 1 to {itemsPerPage} of{" "}
          <span className="font-medium">{listOfItems.length} Courses</span>
        </p>{" "}
      </div>
      <div className="phone:w-full flex phone:justify-center">
        <button
          type="button"
          className={`${styles.paginationDivBtn} ml-4 ${
            lastPage === 1 ? "opacity-25 " : ""
          }`}
          onClick={() => {
            if (currentPage > 1) {
              setCurrentPage(currentPage - 1);
              if (loadUserOptionFromArrow) {
                loadUserOptionFromArrow(
                  `${itemsPerPage * (currentPage - 2)}`,
                  itemsPerPage * (currentPage - 2) + itemsPerPage
                );
              }
            }
          }}
          disabled={currentPage === 1}
        >
          {" "}
          <Image src="/icons/chevron-left.svg" width={25} height={20} />{" "}
        </button>
        {pages.map((pageNum: any) => (
          <button
            type="button"
            id={pageNum}
            onClick={() => {
              setCurrentPage(pageNum);
              if (loadUserOptionFromArrow) {
                loadUserOptionFromArrow(
                  `${itemsPerPage * (pageNum - 1)}`,
                  itemsPerPage * (pageNum - 1) + itemsPerPage
                );
              }
            }}
            disabled={Number.isNaN(pageNum)}
            className={`${
              currentPage === pageNum
                ? `${styles.paginationDivActive}`
                : `${styles.paginationDiv}`
            } `}
          >
            {" "}
            {!Number.isNaN(pageNum) ? pageNum : "..."}
          </button>
        ))}
        <button
          type="button"
          id="pagination-button"
          className={`${styles.paginationDivBtn} ${
            lastPage === 1 ? "opacity-25 " : ""
          } `}
          onClick={() => {
            if (currentPage < lastPage) {
              setCurrentPage(currentPage + 1);
              if (loadUserOptionFromArrow) {
                loadUserOptionFromArrow(
                  `${itemsPerPage * currentPage}`,
                  itemsPerPage * currentPage + itemsPerPage
                );
              }
            }
          }}
          disabled={currentPage === lastPage}
        >
          {" "}
          <Image src="/icons/chevron-right.svg" width={25} height={20} />{" "}
        </button>
      </div>
    </div>
  );
}

export default Pagination;
