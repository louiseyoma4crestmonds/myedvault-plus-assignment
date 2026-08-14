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
import { getLearnerApprovedAssignment } from "../../services/apiCalls/assignment";
import {
  AssignmentColumnsContainerProps,
  Assignment,
} from "./ApprovedAssignment.types";
import styles from "./ApprovedAssignment.module.css";

export default function ApprovedAssignment({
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

  const searchValue = externalSearchValue || "";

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

        const data = await getLearnerApprovedAssignment(token);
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
    return filteredAssignments
      .slice(startIndex, endIndex)
      .map((assignment) => ({
        ...assignment,
        // Ensure all properties needed by FileType are included
        file_extension:
          assignment.file_extension ||
          assignment.upload_file?.name?.split(".").pop() ||
          null,
        file_name: assignment.file_name || assignment.upload_file?.name || null,
        url_text:
          assignment.url_text ||
          (assignment.submission_details?.submission_type === "url"
            ? assignment.submission_details?.url
            : null),
      }));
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
      <EmptyAssignmentState message="You do not have any assignments approved" />
    );
  }

  // Helper function to map assignment to FileTypeData
  const mapToFileTypeData = (assignment: any) => ({
    ...assignment,
    submission_details: {
      submission_type: assignment.submission_details?.submission_type || "file",
      file: assignment.submission_details?.file,
      file_name:
        assignment.submission_details?.file_name || assignment.file_name,
      file_extension:
        assignment.submission_details?.file_extension ||
        assignment.file_extension,
      file_size: assignment.submission_details?.file_size,
      size_display: assignment.submission_details?.size_display,
      submitted_text: assignment.submission_details?.submitted_text,
      url: assignment.submission_details?.url,
      url_text: assignment.submission_details?.url_text || assignment.url_text,
      submitted_date: assignment.submission_details?.submitted_date,
      submitted_at: assignment.submission_details?.submitted_at,
      status: assignment.submission_details?.status || assignment.status,
    },
    upload_file: assignment.upload_file || null,
    submission_status_name: assignment.submission_status_name || "Approved",
    status: assignment.status || "Approved",
  });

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
          <FileType submissions={paginatedAssignments.map(mapToFileTypeData)} />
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
        label="Approved Assignments"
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
