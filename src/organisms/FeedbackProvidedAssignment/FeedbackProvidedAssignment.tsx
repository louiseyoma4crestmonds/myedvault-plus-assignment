import { useEffect, useState, useMemo } from "react";

import EmptyAssignmentState from "@/components/EmptyAssignmentState";
import LoadingSpinner from "@/components/LoadingSpinner/LoadingSpinner";
import { useScreenSize } from "@/hooks/screenSize";
import LearnerAssignmentColumn from "@/molecules/LearnerAssignmentColumn";
import LearnerCourseColumn from "@/molecules/LearnerCourseColumn";
import LearnerDeadlineColumn from "@/molecules/LearnerDeadlineColumn";
import LearnerStatusColumn from "@/molecules/LearnerStatusColumn/LearnerStatusColumn";
import AssignmentCountPagination from "@/molecules/AssignmentCountPagination";
import FileType from "@/molecules/FileType";
import { FileTypeData } from "@/molecules/FileType/FileType.types";

import { getLearnerFeedbackProvidedAssignment } from "../../services/apiCalls/assignment";
import {
  AssignmentColumnsContainerProps,
  Assignment,
} from "./FeedbackProvidedAssignment.types";

export default function FeedbackProvidedAssignment({
  onItemClick = () => {},
  showCourseColumn = true,
  customAssignments,
  searchValue: externalSearchValue,
  // handleSearchChange: externalHandleSearchChange,
  activeStatus = "All",
}: AssignmentColumnsContainerProps): JSX.Element {
  const [isLoading, setIsLoading] = useState(!customAssignments);
  const [assignments, setAssignments] = useState<Assignment[]>([]);
  // const [totalAssignments, setTotalAssignments] = useState(0);
  const [internalSearchValue] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(10);
  const [sortConfig, setSortConfig] = useState<{
    key: "title" | "course" | "deadline_date";
    direction: "asc" | "desc";
  } | null>(null);

  const { isMobile } = useScreenSize();

  // Use external search value if provided, otherwise use internal
  const searchValue =
    externalSearchValue !== undefined
      ? externalSearchValue
      : internalSearchValue;

  useEffect(() => {
    // If customAssignments is provided, use it instead of fetching
    if (customAssignments) {
      setAssignments(customAssignments);
      setIsLoading(false);
      // setTotalAssignments(customAssignments.length);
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

        const data = await getLearnerFeedbackProvidedAssignment(token);
        if (data) {
          setAssignments(data.assignments || []);
          // setTotalAssignments(data.total || 0);
        }
      } catch (error) {
        // Error is handled by the UI through the error state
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

    // Filter by status (All, Active, Overdue) - same logic as trainer
    if (activeStatus !== "All") {
      filtered = filtered.filter((assignment) => {
        const assignmentStatus =
          assignment.submission_status_name?.toLowerCase();
        return assignmentStatus === activeStatus.toLowerCase();
      });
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

  // Handle search change
  // const handleSearchChange = (value: string) => {
  //   if (externalHandleSearchChange) {
  //     externalHandleSearchChange(value);
  //   } else {
  //     setInternalSearchValue(value);
  //   }
  //   setCurrentPage(1); // Reset to first page when search changes
  // };

  // Handle sort
  const handleSort = (key: "title" | "course" | "deadline_date") => {
    setSortConfig((prev) => (prev ? null : { key, direction: "desc" }));
    setCurrentPage(1);
  };

  // Map assignments to the required format for FileType component
  const fileTypeData = paginatedAssignments.map((assignment) => {
    // Create a properly typed submission details object for FileType
    const submissionDetails = assignment.submission_details
      ? {
          ...assignment.submission_details,
          // Ensure file is a string URL, not a File object
          file: assignment.submission_details.file
            ? typeof assignment.submission_details.file === "string"
              ? assignment.submission_details.file
              : assignment.submission_details.file.name
            : undefined,
          // Ensure required fields are present
          submission_type:
            assignment.submission_details.submission_type || "file",
          status: assignment.status || "Feedback Provided",
        }
      : undefined;

    // Create the FileTypeData object
    return {
      id: assignment.id,
      title: assignment.title || "",
      course: assignment.course || "",
      course_id: assignment.course_id || 0,
      deadline_date: assignment.deadline_date,
      status: assignment.status || "Feedback Provided",
      submission_status_name: assignment.submission_status_name as string,
      submission_details: submissionDetails,
      file_extension: assignment.file_extension,
      file_name: assignment.file_name,
      url_text: assignment.url_text,
      upload_file: assignment.upload_file || null,
    } as FileTypeData;
  });

  // Show loading state
  if (isLoading) {
    return <LoadingSpinner />;
  }

  // Show empty state if no assignments
  if (filteredAssignments.length === 0) {
    return (
      <EmptyAssignmentState message="You do not have any assignments with feedback provided" />
    );
  }

  return (
    <>
      <div className="self-stretch inline-flex justify-start items-start">
        <LearnerAssignmentColumn
          onItemClick={onItemClick}
          assignments={paginatedAssignments}
          onSortClick={() => handleSort("title")}
          sortDirection={
            sortConfig?.key === "title" ? sortConfig.direction : undefined
          }
        />
        {!isMobile && showCourseColumn && (
          <FileType submissions={fileTypeData} />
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
        label="Feedback Provided Assignments"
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
