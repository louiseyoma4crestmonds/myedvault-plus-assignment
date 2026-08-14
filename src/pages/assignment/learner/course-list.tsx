import React, { useState, useEffect } from "react";
import ComponentTitle from "@/atoms/ComponentTitle";
import AssignmentCountPagination from "@/molecules/AssignmentCountPagination";
import LearnersBreadCrunIcon from "@/atoms/LearnersBreadCrunIcon";
import AppLayout from "src/Candidate/layouts/Course-library/AppLayout/AppLayout";
import AssignmentPageTitle from "@/atoms/AssignmentPageTitle";
import AssignmentSearch from "@/molecules/AssignmentSearch";
import {
  CourseAssignmentCard,
  CourseCard,
} from "@/components/CourseAssignmentCard/CourseAssignmentCard";
import { LoginProps } from "@/services/dataTypeDefinition.type";
import { getTenantCoursesWithAssignments } from "../../../services/apiCalls/assignment";

export default function CourseList(props: LoginProps): JSX.Element {
  const { userData } = props;
  const [courses, setCourses] = useState<CourseCard[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(10); // 10 courses per page

  useEffect(() => {
    const fetchCourses = async () => {
      try {
        const token = sessionStorage.getItem("token");
        const tenantId = sessionStorage.getItem("tenant_id");

        if (!tenantId || !token) {
          throw new Error("Authentication required. Please login again.");
        }

        setLoading(true);
        const response = await getTenantCoursesWithAssignments(tenantId, token);

        if (!response?.courses) {
          throw new Error("Invalid response format from server");
        }

        // Transform API response to match CourseCard format
        const transformedCourses = response.courses.map((course: any) => ({
          id: course.id,
          title: course.title,
          assignmentsCount: course.assignment_count,
          iconSrc: "/icons/courseCardIcon.svg",
          taskIconSrc: "/icons/taskSquare.svg",
          arrowIconSrc: "/icons/neutralArrowRight.svg",
        }));

        setCourses(transformedCourses);
      } catch (err) {
        setError(
          err instanceof Error ? err.message : "Failed to fetch courses"
        );
        // Error logged for debugging purposes
      } finally {
        setLoading(false);
      }
    };

    fetchCourses();
  }, []);

  const handleSearchChange = (term: string) => {
    setSearchTerm(term);
    setCurrentPage(1);
  };

  // Filter courses based on search term
  const filteredCourses = courses.filter((course) => {
    const searchMatch =
      !searchTerm.trim() ||
      course.title.toLowerCase().includes(searchTerm.toLowerCase());
    return searchMatch;
  });

  // Pagination
  const totalCourses = filteredCourses.length;
  const totalPages = Math.ceil(totalCourses / itemsPerPage);
  const paginatedCourses = filteredCourses.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  // Split paginated courses into rows of 4
  const courseRows: CourseCard[][] = [];
  for (let i = 0; i < paginatedCourses.length; i += 4) {
    courseRows.push(paginatedCourses.slice(i, i + 4));
  }

  const renderCourseCards = () => {
    if (loading) {
      return <div>Loading courses...</div>;
    }

    if (error) {
      return <div className="text-red-500">{error}</div>;
    }

    if (filteredCourses.length === 0) {
      return (
        <div className="text-center py-8 text-gray-500">
          {searchTerm
            ? `No courses found matching "${searchTerm}"`
            : "No courses found"}
        </div>
      );
    }

    return (
      <>
        {courseRows.map((rowCourses) => (
          <div
            key={`course-row-${rowCourses.map((c) => c.id).join("-")}`}
            className="self-stretch flex flex-wrap justify-start items-center gap-4"
          >
            {rowCourses.map((course: CourseCard) => (
              <div
                key={course.id}
                className="w-full sm:flex-1 sm:min-w-[200px] sm:max-w-[calc(25%-12px)]"
              >
                <CourseAssignmentCard
                  courses={[course]}
                  className="w-full h-full"
                />
              </div>
            ))}
          </div>
        ))}
      </>
    );
  };

  return (
    <AppLayout pageTitle="Assignments" userData={userData} title="Assignments">
      <div className="overflow-y-auto max-h-[calc(100vh-8rem)] sm:max-h-[calc(100vh-5rem)]">
        <div className="sm:m-2">
          <div className="relative sm:items-center sm:justify-between text-left text-[20px] text-[#3c3c3c] m-4">
            <div className="self-stretch inline-flex justify-start items-center gap-2 mb-4">
              <LearnersBreadCrunIcon href="/assignment/learner/overview" />
              <AssignmentPageTitle
                className="font-bold text-3xl"
                title="Course Assignments"
              />
            </div>

            <div className="hidden sm:flex w-full relative flex-col items-start justify-start text-left text-sm text-[#979797] my-4">
              <AssignmentSearch
                value={searchTerm}
                onChange={handleSearchChange}
              />
            </div>

            <div className="w-full self-stretch px-4 py-4 sm:px-8 sm:py-8 bg-white rounded-xl inline-flex flex-col justify-start items-start mt-4 gap-2.5">
              <div className=" sm:hidden w-full relative flex flex-col items-start justify-start text-left text-sm text-[#979797] mb-4 mt-">
                <AssignmentSearch
                  value={searchTerm}
                  onChange={handleSearchChange}
                />
              </div>
              <div className="self-stretch flex flex-col justify-start items-start gap-6">
                <div className="self-stretch justify-between items-center border-b border-neutral-200 pb-4">
                  <ComponentTitle title="All Courses With Assignment" />
                  <div className="justify-start text-neutral-600 text-sm sm:text-base font-normal leading-normal mt-1">
                    These are the list of courses that has assignments.
                  </div>
                </div>

                {renderCourseCards()}

                {totalCourses > 0 && (
                  <AssignmentCountPagination
                    count={totalCourses}
                    currentPage={currentPage}
                    totalPages={totalPages}
                    onPageChange={setCurrentPage}
                    itemsPerPage={itemsPerPage}
                    onItemsPerPageChange={setItemsPerPage}
                    label="Courses"
                    hideItemsPerPage
                    centerOnMobile
                  />
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </AppLayout>
  );
}
