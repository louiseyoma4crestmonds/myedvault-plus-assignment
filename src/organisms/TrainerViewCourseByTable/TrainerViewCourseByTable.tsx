import { useState, useEffect, useMemo } from "react";

import LoadingSpinner from "@/components/LoadingSpinner/LoadingSpinner";
import AssignmentCountPagination from "@/molecules/AssignmentCountPagination/AssignmentCountPagination";
import AssignmentSearch from "@/molecules/AssignmentSearch";
import CourseColumn from "@/molecules/CourseColumn";
import NumberOfAssignment from "@/molecules/NumberOfAssignment";

import { getTenantAssignment } from "../../services/apiCalls/assignment";
import { Assignment, CourseData } from "./TrainerViewCourseByTable.types";
import styles from "./TrainerViewCourseByTable.module.css";

export default function TrainerViewCourseByTable(): JSX.Element {
  const [assignments, setAssignments] = useState<Assignment[]>([]);
  const [originalCourses, setOriginalCourses] = useState<CourseData[]>([]); // Store initial course order
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(10);
  const [sortConfig, setSortConfig] = useState<{
    key: "course" | "count";
    direction: "asc" | "desc";
  } | null>(null);

  // Group assignments by course
  const coursesData = useMemo(() => {
    const coursesMap = new Map<number, CourseData>();

    assignments.forEach((assignment) => {
      if (!coursesMap.has(assignment.course_id)) {
        coursesMap.set(assignment.course_id, {
          course: assignment.course,
          course_id: assignment.course_id,
          assignments: [],
        });
      }
      coursesMap.get(assignment.course_id)?.assignments.push(assignment);
    });

    const courses = Array.from(coursesMap.values());

    // Store the initial order on first load
    if (originalCourses.length === 0 && courses.length > 0) {
      setOriginalCourses([...courses]);
    }

    return courses;
  }, [assignments, originalCourses]);

  // Toggle between original and reversed order
  const sortedCourses = useMemo(() => {
    if (sortConfig) {
      return [...coursesData].reverse(); // Reverse the current list
    }
    return originalCourses.length > 0 ? [...originalCourses] : [...coursesData]; // Return original order if available
  }, [coursesData, sortConfig, originalCourses]);

  // Filter courses based on search term
  const filteredCourses = useMemo(() => {
    if (!searchTerm) return sortedCourses;
    return sortedCourses.filter((course) =>
      course.course.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [sortedCourses, searchTerm]);

  // Paginate courses
  const paginatedCourses = useMemo(() => {
    const startIndex = (currentPage - 1) * itemsPerPage;
    const endIndex = startIndex + itemsPerPage;
    return filteredCourses.slice(startIndex, endIndex);
  }, [filteredCourses, currentPage, itemsPerPage]);

  const handleSort = (key: "course" | "count") => {
    // Toggle between original and reversed order
    setSortConfig((prev) => (prev ? null : { key, direction: "desc" }));
    setCurrentPage(1);
  };

  useEffect(() => {
    const fetchAssignments = async () => {
      try {
        const token = sessionStorage.getItem("token") || "";
        const tenantId = parseInt(
          sessionStorage.getItem("tenant_id") || "0",
          10
        );

        if (!token || Number.isNaN(tenantId)) {
          throw new Error("Authentication required");
        }

        const response = await getTenantAssignment(tenantId, token);
        if (response?.data) {
          setAssignments(response.data);
        } else {
          throw new Error("No assignments found");
        }
      } catch (err) {
        setError(
          err instanceof Error ? err.message : "An unknown error occurred"
        );
      } finally {
        setLoading(false);
      }
    };

    fetchAssignments();
  }, []);

  const handleSearchChange = (term: string) => {
    setSearchTerm(term);
    setCurrentPage(1);
  };

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
  };

  if (loading) {
    return <LoadingSpinner />;
  }

  if (error) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[50vh] text-red-500">
        <div className="text-lg font-medium mb-2">
          Error loading assignments
        </div>
        <div className="text-sm">{error}</div>
        <button
          onClick={() => window.location.reload()}
          className="mt-4 px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 transition-colors"
        >
          Retry
        </button>
      </div>
    );
  }

  const totalCourses = filteredCourses.length;
  const totalPages = Math.ceil(totalCourses / itemsPerPage);

  // Prepare data for CourseColumn
  const courseColumnData = paginatedCourses.flatMap((course) =>
    course.assignments.map((assignment) => ({
      ...assignment,
      course_name: course.course,
      total_assignments_for_course: course.assignments.length,
    }))
  );

  // Prepare data for NumberOfAssignment
  const assignmentCountData = paginatedCourses.map((course) => ({
    id: course.course_id,
    course: course.course,
    total_assignments_for_course: course.assignments.length,
  }));

  return (
    <div className={styles.style1}>
      <div className={styles.style2}>
        <div className={styles.style3}>
          <AssignmentSearch value={searchTerm} onChange={handleSearchChange} />
        </div>
      </div>

      <div className="w-full relative flex flex-row items-start justify-start text-left text-sm text-[#111928]">
        <CourseColumn
          assignments={courseColumnData}
          deduplicate
          onSortClick={() => handleSort("course")}
          sortDirection={
            sortConfig?.key === "course" ? sortConfig.direction : undefined
          }
        />
        <NumberOfAssignment
          assignments={assignmentCountData}
          onSortClick={() => handleSort("count")}
          sortDirection={
            sortConfig?.key === "count" ? sortConfig.direction : undefined
          }
        />
      </div>

      <AssignmentCountPagination
        label="Courses"
        count={totalCourses}
        currentPage={currentPage}
        totalPages={totalPages}
        onPageChange={handlePageChange}
        itemsPerPage={itemsPerPage}
        onItemsPerPageChange={setItemsPerPage}
      />
    </div>
  );
}
