import { useState, useEffect } from "react";
import {
  CourseAssignmentCard,
  CourseCard,
} from "@/components/CourseAssignmentCard/CourseAssignmentCard";
import { getTenantCoursesWithAssignments } from "../../services/apiCalls/assignment";
import styles from "./AllLearnersCourseAssignmentCard.module.css";

export default function LearnersCourseAssignmentCard(): JSX.Element {
  const [courses, setCourses] = useState<CourseCard[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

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

        // Transform API response to match your exact CourseCard format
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

  if (loading) {
    return <div>Loading courses...</div>;
  }

  if (error) {
    return <div className="text-red-500">{error}</div>;
  }

  if (courses.length === 0) {
    return <div>No courses found</div>;
  }

  // Split courses into groups of 4 for each row - EXACTLY matching your layout
  const courseRows = [];
  for (let i = 0; i < courses.length; i += 4) {
    courseRows.push(courses.slice(i, i + 4));
  }

  return (
    <>
      {courseRows.map((rowCourses) => (
        <div
          key={`row-${rowCourses.map((c) => c.id).join("-")}`}
          className={styles.rowWrapper}
        >
          {rowCourses.map((course) => (
            <div key={course.id} className={styles.courseItem}>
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
}
