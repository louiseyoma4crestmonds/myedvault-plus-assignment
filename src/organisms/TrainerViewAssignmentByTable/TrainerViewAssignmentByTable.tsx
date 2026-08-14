import { useState, useEffect } from "react";

import LoadingSpinner from "@/components/LoadingSpinner/LoadingSpinner";
import { useScreenSize } from "@/hooks/screenSize";
import { Assignment } from "@/molecules/AssignmentColumn/AssignmentColumn.types";
import AssignmentColumn from "@/molecules/AssignmentColumn/AssignmentColumn";
import AssignmentCountPagination from "@/molecules/AssignmentCountPagination/AssignmentCountPagination";
import AssignmentSearch from "@/molecules/AssignmentSearch";
import CourseColumn from "@/molecules/CourseColumn";
import Deadline from "@/molecules/DeadlineColumn";
import Sort from "@/molecules/Sort";
import SubmissionColumn from "@/molecules/SubmissionColumn/SubmissionColumn";

import { getTenantAssignment } from "../../services/apiCalls/assignment";
import styles from "./TrainerViewAssignmentByTable.module.css";

export default function TrainerViewAssignmentByTable(): JSX.Element {
  const [searchValue, setSearchValue] = useState("");
  const [assignments, setAssignments] = useState<Assignment[]>([]);
  const [originalOrder, setOriginalOrder] = useState<Assignment[]>([]); // Store initial order
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [activeStatus, setActiveStatus] = useState("All");
  const { isMobile } = useScreenSize();

  const [sortConfig, setSortConfig] = useState<{
    key: "title" | "deadline_date";
    direction: "asc" | "desc";
  } | null>(null);

  // Pagination state
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(10);

  useEffect(() => {
    const token = sessionStorage.getItem("token") || "";
    const tenantIdStr = sessionStorage.getItem("tenant_id") || "";
    const tenantId = parseInt(tenantIdStr, 10);

    if (!token || Number.isNaN(tenantId)) {
      setError("Authentication required");
      setLoading(false);
      return;
    }

    const fetchAssignments = async () => {
      try {
        const response = await getTenantAssignment(tenantId, token);
        if (response && response.data) {
          setAssignments(response.data);
          setOriginalOrder(response.data); // Store the original order
        } else {
          setError("No assignments found");
        }
      } catch (err) {
        setError("Failed to load assignments");
      } finally {
        setLoading(false);
      }
    };

    fetchAssignments();
  }, []);

  const handleSort = (key: "title" | "deadline_date") => {
    // Toggle between original and reversed order
    setSortConfig((prev) => (prev ? null : { key, direction: "desc" }));
    setCurrentPage(1);
  };

  // Toggle between original and reversed order
  const sortedAssignments = sortConfig
    ? [...assignments].reverse() // Reverse the current list
    : [...originalOrder]; // Reset to original API order

  // Filter assignments based on search and status
  const filteredAssignments = sortedAssignments.filter((assignment) => {
    const searchMatch =
      !searchValue ||
      assignment.title.toLowerCase().includes(searchValue.toLowerCase()) ||
      (assignment.course &&
        assignment.course.toLowerCase().includes(searchValue.toLowerCase()));

    const statusMatch =
      activeStatus === "All" || assignment.status === activeStatus;

    return searchMatch && statusMatch;
  });

  // Pagination calculations
  const totalItems = filteredAssignments.length;
  const totalPages = Math.ceil(totalItems / itemsPerPage);
  const currentAssignments = filteredAssignments.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const handleSearchChange = (value: string) => {
    setSearchValue(value);
    setCurrentPage(1);
  };

  const handleStatusChange = (status: string) => {
    setActiveStatus(status);
    setCurrentPage(1);
  };

  if (loading) {
    return <LoadingSpinner />;
  }

  if (error) {
    return <div className={styles.error}>{error}</div>;
  }

  return (
    <div className={styles.style1}>
      <div className={styles.style2}>
        <div className={styles.style3}>
          {isMobile ? (
            <div className={styles.style4}>
              <AssignmentSearch
                value={searchValue}
                onChange={handleSearchChange}
              />
            </div>
          ) : (
            <AssignmentSearch
              value={searchValue}
              onChange={handleSearchChange}
            />
          )}

          {isMobile ? (
            <div className={styles.style5}>
              <Sort active={activeStatus} onStatusChange={handleStatusChange} />
            </div>
          ) : (
            <Sort active={activeStatus} onStatusChange={handleStatusChange} />
          )}
        </div>
      </div>

      <div className={styles.style6}>
        <AssignmentColumn
          assignments={currentAssignments}
          onSortClick={() => handleSort("title")}
          sortDirection={
            sortConfig?.key === "title" ? sortConfig.direction : undefined
          }
        />
        {!isMobile && (
          <CourseColumn
            assignments={currentAssignments}
            onSortClick={() => handleSort("title")}
            sortDirection={
              sortConfig?.key === "title" ? sortConfig.direction : undefined
            }
          />
        )}

        <Deadline
          assignments={currentAssignments}
          onSortClick={() => handleSort("deadline_date")}
          sortDirection={
            sortConfig?.key === "deadline_date"
              ? sortConfig.direction
              : undefined
          }
        />

        {!isMobile && <SubmissionColumn assignments={currentAssignments} />}
      </div>

      <AssignmentCountPagination
        count={totalItems}
        currentPage={currentPage}
        totalPages={totalPages}
        onPageChange={setCurrentPage}
        itemsPerPage={itemsPerPage}
        onItemsPerPageChange={(n) => {
          setItemsPerPage(n);
          setCurrentPage(1);
        }}
      />
    </div>
  );
}
