import { useEffect, useState, useMemo } from "react";
import EmptyAssignmentState from "@/components/EmptyAssignmentState";
import LoadingSpinner from "@/components/LoadingSpinner/LoadingSpinner";
import { useScreenSize } from "@/hooks/screenSize";
import FileType from "@/molecules/FileType";
import AssignmentCountPagination from "@/molecules/AssignmentCountPagination";
import LearnerAssignmentColumn from "@/molecules/LearnerAssignmentColumn";
import LearnerCourseColumn from "@/molecules/LearnerCourseColumn";
import LearnerDeadlineColumn from "@/molecules/LearnerDeadlineColumn";
import LearnerStatusColumn from "@/molecules/LearnerStatusColumn/LearnerStatusColumn";
import { getLearnerPendingReviewAssignment } from "../../services/apiCalls/assignment";
import {
  AssignmentColumnsContainerProps,
  Assignment,
} from "./PendingAssignments.types";
import styles from "./PendingAssignment.module.css";

export default function PendingAssignments({
  onItemClick = () => {},
  showCourseColumn = true,
  customAssignments,
  searchValue: externalSearchValue,
  activeStatus = "All",
}: AssignmentColumnsContainerProps): JSX.Element {
  const [isLoading, setIsLoading] = useState(!customAssignments);
  const [assignments, setAssignments] = useState<Assignment[]>([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(10);
  const [sortConfig, setSortConfig] = useState<{
    key: "title" | "course" | "deadline_date";
    direction: "asc" | "desc";
  } | null>(null);

  const { isMobile } = useScreenSize();

  useEffect(() => {
    // If customAssignments is provided, use it instead of fetching
    if (customAssignments) {
      setAssignments(customAssignments);
      setIsLoading(false);
      return;
    }

    // Otherwise fetch assignments from API
    const fetchAssignments = async () => {
      setIsLoading(true);
      try {
        const token = sessionStorage.getItem("token");
        if (!token) {
          setIsLoading(false);
          return;
        }

        const data = await getLearnerPendingReviewAssignment(token);
        if (data) {
          setAssignments(data.assignments || []);
        }
      } catch (error) {
        // Error is handled by the component's state
      } finally {
        setIsLoading(false);
      }
    };

    fetchAssignments();
  }, [customAssignments]);

  const searchValue = externalSearchValue || "";

  // Filter assignments based on search term and status (same logic as trainer)
  const filteredAssignments = useMemo(() => {
    let filtered = assignments;

    // Filter by search term
    if (searchValue) {
      filtered = filtered.filter(
        (assignment) =>
          assignment.title.toLowerCase().includes(searchValue.toLowerCase()) ||
          (assignment.course &&
            assignment.course.toLowerCase().includes(searchValue.toLowerCase()))
      );
    }

    // Filter by status (All, Active, Overdue) using API status field
    if (activeStatus !== "All") {
      filtered = filtered.filter(
        (assignment) => assignment.status === activeStatus
      );
    }

    // Sort assignments (same logic as trainer)
    if (sortConfig) {
      filtered = [...filtered].reverse(); // Reverse the current list
    }

    return filtered;
  }, [assignments, searchValue, activeStatus, sortConfig]);

  // Pagination calculations
  const totalItems = filteredAssignments.length;
  const totalPages = Math.ceil(totalItems / itemsPerPage);

  // Get current page items
  const paginatedAssignments = useMemo(() => {
    const startIndex = (currentPage - 1) * itemsPerPage;
    const endIndex = startIndex + itemsPerPage;
    return filteredAssignments.slice(startIndex, endIndex);
  }, [filteredAssignments, currentPage, itemsPerPage]);

  // Handle sort
  const handleSort = (key: "title" | "course" | "deadline_date") => {
    setSortConfig((prev) => (prev ? null : { key, direction: "desc" }));
    setCurrentPage(1);
  };

  // Show loading state
  if (isLoading) {
    return <LoadingSpinner />;
  }

  // Show empty state if no assignments
  if (filteredAssignments.length === 0) {
    return (
      <EmptyAssignmentState message="You do not have any assignments pending review" />
    );
  }

  return (
    <>
      <div className={styles.style1}>
        <LearnerAssignmentColumn
          onItemClick={onItemClick}
          assignments={paginatedAssignments}
          onSortClick={() => handleSort("title")}
          sortDirection={
            sortConfig?.key === "title" ? sortConfig.direction : undefined
          }
        />
        {!isMobile && showCourseColumn && (
          <FileType submissions={paginatedAssignments} />
        )}
        {!isMobile && showCourseColumn && (
          <LearnerCourseColumn
            assignments={paginatedAssignments}
            onSortClick={() => handleSort("course")}
            sortDirection={
              sortConfig?.key === "course" ? sortConfig.direction : undefined
            }
          />
        )}
        <LearnerDeadlineColumn
          assignments={paginatedAssignments}
          onSortClick={() => handleSort("deadline_date")}
          sortDirection={
            sortConfig?.key === "deadline_date"
              ? sortConfig.direction
              : undefined
          }
        />
        {!isMobile && (
          <LearnerStatusColumn assignments={paginatedAssignments} />
        )}
      </div>
      <AssignmentCountPagination
        label="Pending Assignments"
        count={totalItems}
        currentPage={currentPage}
        totalPages={totalPages}
        onPageChange={setCurrentPage}
        itemsPerPage={itemsPerPage}
        onItemsPerPageChange={(n) => {
          setItemsPerPage(n);
          setCurrentPage(1);
        }}
        hideItemsPerPage
        centerOnMobile
      />
    </>
  );
}
