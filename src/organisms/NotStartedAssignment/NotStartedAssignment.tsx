import { useEffect, useState, useMemo } from "react";

import { useScreenSize } from "@/hooks/screenSize";
import LoadingSpinner from "@/components/LoadingSpinner/LoadingSpinner";
import EmptyAssignmentState from "@/components/EmptyAssignmentState";
import AssignmentCountPagination from "@/molecules/AssignmentCountPagination";
import LearnerAssignmentColumn from "@/molecules/LearnerAssignmentColumn";
import LearnerCourseColumn from "@/molecules/LearnerCourseColumn";
import LearnerDeadlineColumn from "@/molecules/LearnerDeadlineColumn";
import LearnerStatusColumn from "@/molecules/LearnerStatusColumn/LearnerStatusColumn";

import { getLearnerNotStartedAssignment } from "../../services/apiCalls/assignment";
import {
  AssignmentColumnsContainerProps,
  Assignment,
} from "./NotStartedAssignment.types";
import styles from "./NotStartedAssignment.module.css";

export default function NotStartedAssignment({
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

        const data = await getLearnerNotStartedAssignment(token);
        if (data) {
          setAssignments(data.assignments || []);
        }
      } catch {
        // Error is handled by the component state
      } finally {
        setIsLoading(false);
      }
    };

    fetchAssignments();
  }, [customAssignments]);

  // Filter assignments based on search term and status (same logic as trainer)
  const filteredAssignments = useMemo(() => {
    let filtered = assignments;

    // Filter by search term
    if (externalSearchValue) {
      filtered = filtered.filter(
        (assignment) =>
          assignment.title
            .toLowerCase()
            .includes(externalSearchValue.toLowerCase()) ||
          (assignment.course &&
            assignment.course
              .toLowerCase()
              .includes(externalSearchValue.toLowerCase()))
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
  }, [assignments, externalSearchValue, activeStatus, sortConfig]);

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
      <EmptyAssignmentState message="You do not have any assignments not started" />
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
        label="Not Started Assignments"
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
