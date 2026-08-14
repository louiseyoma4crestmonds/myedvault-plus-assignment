import { useState, useEffect } from "react";
import ButtonWithoutFillColor from "@/atoms/ButtonWithoutFillColor";
import ComponentTitle from "@/atoms/ComponentTitle";
import LearnersCourseAssignmentCard from "@/molecules/LearnersCourseAssignmentCard";
import NoCourseState from "@/molecules/NoCourseState";
import { getTenantCoursesWithAssignments } from "../../services/apiCalls/assignment";
import styles from "./learnersCourseAssignment.module.css";

export default function LearnersCourseAssignment(): JSX.Element {
  const [courses, setCourses] = useState<any[]>([]);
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

        // LIMIT TO 4 COURSES HERE
        const limitedCourses = response.courses.slice(0, 4); // Only take first 4
        setCourses(limitedCourses || []);
      } catch (err) {
        setError(
          err instanceof Error ? err.message : "Failed to fetch courses"
        );
        // Error fetching courses
        setCourses([]); // Reset on error
      } finally {
        setLoading(false);
      }
    };

    fetchCourses();
  }, []);

  if (loading) {
    return (
      <div className={styles.container}>
        <div className={styles.contentWrapper}>
          <div className={styles.header}>
            <ComponentTitle title="Your Courses Assignments" />
          </div>
          <div className={styles.loadingText}>Loading courses...</div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className={styles.container}>
        <div className={styles.contentWrapper}>
          <div className={styles.header}>
            <ComponentTitle title="Your Courses Assignments" />
          </div>
          <div className={styles.errorText}>{error}</div>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.container}>
      <div className={styles.contentWrapper}>
        <div className={styles.header}>
          <ComponentTitle title="Your Courses Assignments" />
          {/* Desktop only button */}
          <div className={styles.desktopButton}>
            <ButtonWithoutFillColor
              dataCy="view-all-course"
              className={styles.desktopButtonInner}
              imageSrc="/icons/rightArrow.svg"
              imageAlt="Right Arrow"
              label="View All Courses with Assignments"
              iconPosition="right"
              href="/assignment/learner/course-list"
            />
          </div>
        </div>
        {courses.length === 0 ? (
          <NoCourseState />
        ) : (
          <>
            <div className={styles.courseCardsContainer}>
              <div
                className={styles.scrollableContainer}
                style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
              >
                {/* Hide scrollbar for Webkit browsers */}
                <style>{`
                  .scrollbar-none::-webkit-scrollbar { display: none; }
                `}</style>
                <LearnersCourseAssignmentCard courses={courses} />
              </div>
            </div>
            {/* Mobile only button below cards */}
            <div className={styles.mobileButton}>
              <ButtonWithoutFillColor
                className={styles.mobileButtonInner}
                imageSrc="/icons/rightArrow.svg"
                imageAlt="Right Arrow"
                label="View All Courses with Assignments"
                iconPosition="right"
                href="/assignment/learner/course-list"
              />
            </div>
          </>
        )}
      </div>
    </div>
  );
}
