import { useState } from "react";
import AssignmentSearch from "@/molecules/AssignmentSearch";
import Sort from "@/molecules/Sort";
import AssignmentPageTitle from "@/atoms/AssignmentPageTitle";
import Deadline from "@/molecules/Deadline";
import AssignmentCountPagination from "@/molecules/AssignmentCountPagination/AssignmentCountPagination";
import CourseAssignments from "@/molecules/CourseAssignments";
import { ListCourseProps } from "./ListCourse.types";
import styles from "./ListCourse.module.css";

export default function ListCourse({
  assignments,
}: ListCourseProps): JSX.Element {
  const [searchTerm, setSearchTerm] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [activeStatus, setActiveStatus] = useState("All");
  const [sortConfig, setSortConfig] = useState<{
    key: "title" | "deadline_date";
    direction: "asc" | "desc";
  } | null>(null);
  const [itemsPerPage, setItemsPerPage] = useState(10);
  const [originalOrder] = useState(assignments); // Store initial order

  const handleSort = (key: "title" | "deadline_date") => {
    // Toggle between original and reversed order
    setSortConfig((prev) => (prev ? null : { key, direction: "desc" }));
    setCurrentPage(1);
  };

  // Toggle between original and reversed order
  const sortedAssignments = sortConfig
    ? [...assignments].reverse() // Reverse the current list
    : [...originalOrder]; // Return to original order

  // Filter assignments
  const filteredAssignments = sortedAssignments.filter((assignment) => {
    const searchMatch =
      !searchTerm.trim() ||
      assignment.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (assignment.course &&
        assignment.course.toLowerCase().includes(searchTerm.toLowerCase()));

    const statusMatch =
      activeStatus === "All" ||
      assignment.status?.toLowerCase() === activeStatus.toLowerCase();

    return searchMatch && statusMatch;
  });

  // Pagination
  const totalAssignments = filteredAssignments.length;
  const totalPages = Math.ceil(totalAssignments / itemsPerPage);
  const paginatedAssignments = filteredAssignments.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const deadlineData = paginatedAssignments.map((a) => ({
    id: a.id,
    deadline_date: a.deadline_date,
    title: a.title,
    course: a.course,
  }));

  const handleSearchChange = (term: string) => {
    setSearchTerm(term);
    setCurrentPage(1);
  };

  const handleStatusChange = (status: string) => {
    setActiveStatus(status);
    setCurrentPage(1);
  };

  // Shared block
  const SearchAndSort = (
    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between w-full gap-2 sm:gap-4">
      {/* Search with top & bottom border only on mobile, and padding */}
      <div className="block sm:hidden border-t border-b border-gray-300/50 py-2 px-2">
        <AssignmentSearch value={searchTerm} onChange={handleSearchChange} />
      </div>

      {/* Desktop search (no border, no extra padding) */}
      <div className="hidden sm:block sm:w-auto">
        <AssignmentSearch value={searchTerm} onChange={handleSearchChange} />
      </div>

      {/* Sort is shown in both views */}
      <div className="px-4 pb-4 sm:px-0 border-b border-gray-300/50 sm:border-b-0">
        <Sort active={activeStatus} onStatusChange={handleStatusChange} />
      </div>
    </div>
  );

  return (
    <div className={styles.style2}>
      {/* Tablet/Desktop - show at the top */}
      <div className="hidden w-full sm:flex justify-between mb-4">
        {SearchAndSort}
      </div>

      <div className="w-full h-full relative rounded-lg bg-white text-left text-base text-[#262626] px-0 sm:px-4 py-4 mt-0">
        <div className="pb-4 px-4 sm:px-0 border-b-0 sm:border-b sm:border-[#D1D5DB80]">
          <AssignmentPageTitle
            title="All Assignments"
            className="relative text-base text-[#262626] text-left"
          />
          <p className="relative text-sm sm:text-base leading-[150%] text-[#555] text-left">
            These are the list of assignments under this course.
          </p>
        </div>

        {/* Mobile - show Search/Sort below title */}
        <div className="block sm:hidden">{SearchAndSort}</div>

        <div className="w-full relative flex flex-row items-start justify-start text-left text-sm text-[#111928] md:mt-8 mt-0">
          <CourseAssignments
            assignments={paginatedAssignments}
            onSortClick={() => handleSort("title")}
            sortDirection={
              sortConfig?.key === "title" ? sortConfig.direction : undefined
            }
          />
          <Deadline
            assignments={deadlineData}
            onSortClick={() => handleSort("deadline_date")}
            sortDirection={
              sortConfig?.key === "deadline_date"
                ? sortConfig.direction
                : undefined
            }
          />
        </div>

        {totalAssignments > 0 && (
          <AssignmentCountPagination
            count={totalAssignments}
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={setCurrentPage}
            itemsPerPage={itemsPerPage}
            onItemsPerPageChange={setItemsPerPage}
            label="Assignments"
          />
        )}
      </div>
    </div>
  );
}
