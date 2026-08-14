import { useState, useMemo, useEffect } from "react";
import { useRouter } from "next/router";

import LoadingSpinner from "@/components/LoadingSpinner/LoadingSpinner";
import ComponentTitle from "@/atoms/ComponentTitle";
import ButtonWithoutFillColor from "@/atoms/ButtonWithoutFillColor/ButtonWithoutFillColor";
import { useScreenSize } from "@/hooks/screenSize";
import RecentActivityDateTimeColumn from "@/molecules/RecentActivityDateTimeColumn";
import RecentActivityActivityColumn from "@/molecules/RecentActivityActivityColumn";
import RecentActivityAssignmentsColumn from "@/molecules/RecentActivityAssignmentsColumn";
import RecentActivityCoursesColumn from "@/molecules/RecentActivityCoursesColumn";
import LearnerRecentActivityStatusColumn from "@/molecules/LearnerRecentActivityStatusColumn";
import RecentActtivityEmptyState from "@/molecules/RecentActtivityEmptyState";
import LearnerAssignmentDetails from "@/organisms/LearnerAssignmentDetails";

import RecentActivityDeadlineColumn from "../../molecules/RecentActivityDeadlineColumn";
import { RecentActivity } from "./LearnerRecentActivity.types";
import styles from "./LearnerRecentActivity.module.css";
import {
  getUserAssignmentActivities,
  getLearnerAssignmentDetail,
} from "../../services/apiCalls/assignment";

export default function LearnerRecentActivity(): JSX.Element {
  const router = useRouter();
  const { isMobile } = useScreenSize();
  const [sortConfig, setSortConfig] = useState<{
    key: "date" | "activity" | "assignment" | "course" | "deadline";
    direction: "asc" | "desc";
  } | null>(null);
  const [activities, setActivities] = useState<RecentActivity[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedAssignment, setSelectedAssignment] = useState<number | null>(
    null
  );
  const [assignmentDetails, setAssignmentDetails] = useState<any>(null);
  const [assignmentLoading, setAssignmentLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Fetch activities from API
  useEffect(() => {
    const fetchActivities = async () => {
      try {
        setLoading(true);
        const token = sessionStorage.getItem("token");

        if (!token) {
          // No token found
          setLoading(false);
          return;
        }

        const response = await getUserAssignmentActivities(token);
        if (response?.activities && Array.isArray(response.activities)) {
          // Map API response to RecentActivity interface
          const mappedActivities: RecentActivity[] = response.activities.map(
            (activity: any) => ({
              id: activity.id,
              date: activity.date,
              activity: activity.action_type,
              assignment: activity.assignment_title,
              assignment_id: activity.assignment_id,
              course: activity.course_title,
              course_id: activity.course_id,
              status: activity.submission_status_name,
              deadline: activity.deadline,
            })
          );

          setActivities(mappedActivities);
        } else {
          setActivities([]);
        }
      } catch (err) {
        // Error fetching activities
        setError("Failed to fetch activities");
      } finally {
        setLoading(false);
      }
    };

    fetchActivities();
  }, []);

  // Sort activities
  const sortedActivities = useMemo(() => {
    let sorted = [...activities];
    if (sortConfig) {
      sorted = sorted.reverse();
    }
    return sorted;
  }, [activities, sortConfig]);

  // Handle sort
  const handleSort = (
    key: "date" | "activity" | "assignment" | "course" | "deadline"
  ) => {
    setSortConfig((prev) => (prev ? null : { key, direction: "desc" }));
  };

  const handleViewAll = () => {
    router.push("/assignment/learner/overview");
  };

  const handleAssignmentClick = async (activityId: number) => {
    try {
      setAssignmentLoading(true);
      setError(null);
      const token = sessionStorage.getItem("token");

      if (!token) {
        throw new Error("Authentication token not found");
      }

      // Find the activity to get the assignment_id
      const activity = activities.find((a) => a.id === activityId);
      if (!activity) {
        throw new Error("Activity not found");
      }

      const details = await getLearnerAssignmentDetail(
        activity.assignment_id,
        token
      );
      setAssignmentDetails(details);
      setSelectedAssignment(activity.assignment_id);
    } catch (err: any) {
      setError(err.message || "Failed to load assignment details");
    } finally {
      setAssignmentLoading(false);
    }
  };

  const handleCloseDetails = () => {
    setSelectedAssignment(null);
    setAssignmentDetails(null);
  };

  if (loading) {
    return (
      <div className={styles.container}>
        <div className={styles.header}>
          <ComponentTitle title="My Recent Activities" />
        </div>
        <div className={styles.divider} />
        <LoadingSpinner />
      </div>
    );
  }

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <ComponentTitle title="My Recent Activities" />
        {/* Desktop only button */}
        <div className="hidden sm:block">
          <ButtonWithoutFillColor
            dataCy="view-all-course"
            className="py-2 px-4 rounded outline outline-1 outline-offset-[-1px] text-indigo-600 outline-indigo-600 flex justify-center text-sm font-normal items-center gap-1.5"
            imageSrc="/icons/rightArrow.svg"
            imageAlt="Right Arrow"
            label="View All Assignments"
            iconPosition="right"
            href="/assignment/learner/assignments"
          />
        </div>
      </div>

      <div className={styles.divider} />

      {sortedActivities.length === 0 ? (
        <div className="w-full flex justify-center items-center my-8">
          <RecentActtivityEmptyState />
        </div>
      ) : (
        <div className={styles.tableContainer}>
          {/* Show only assignment and deadline columns on mobile */}
          {isMobile ? (
            <>
              <RecentActivityAssignmentsColumn
                activities={sortedActivities}
                onSortClick={() => handleSort("assignment")}
                sortDirection={
                  sortConfig?.key === "assignment"
                    ? sortConfig.direction
                    : undefined
                }
                onAssignmentClick={handleAssignmentClick}
              />
              <RecentActivityDeadlineColumn
                activities={sortedActivities}
                onSortClick={() => handleSort("deadline")}
                sortDirection={
                  sortConfig?.key === "deadline"
                    ? sortConfig.direction
                    : undefined
                }
              />
            </>
          ) : (
            // Show all columns on desktop
            <>
              <RecentActivityDateTimeColumn
                activities={sortedActivities}
                onSortClick={() => handleSort("date")}
                sortDirection={
                  sortConfig?.key === "date" ? sortConfig.direction : undefined
                }
              />
              <RecentActivityActivityColumn
                activities={sortedActivities}
                onSortClick={() => handleSort("activity")}
                sortDirection={
                  sortConfig?.key === "activity"
                    ? sortConfig.direction
                    : undefined
                }
              />
              <RecentActivityAssignmentsColumn
                activities={sortedActivities}
                onSortClick={() => handleSort("assignment")}
                sortDirection={
                  sortConfig?.key === "assignment"
                    ? sortConfig.direction
                    : undefined
                }
                onAssignmentClick={handleAssignmentClick}
              />
              <RecentActivityCoursesColumn
                activities={sortedActivities}
                onSortClick={() => handleSort("course")}
                sortDirection={
                  sortConfig?.key === "course"
                    ? sortConfig.direction
                    : undefined
                }
              />
              <div className={styles.style2}>
                <LearnerRecentActivityStatusColumn
                  activities={sortedActivities}
                />
              </div>
              <RecentActivityDeadlineColumn
                activities={sortedActivities}
                onSortClick={() => handleSort("deadline")}
                sortDirection={
                  sortConfig?.key === "deadline"
                    ? sortConfig.direction
                    : undefined
                }
              />
            </>
          )}
        </div>
      )}
      {/* Add this right before the closing container div */}
      {isMobile && (
        <div className="w-full flex justify-center">
          <ButtonWithoutFillColor
            dataCy="view-all-course-mobile"
            className="py-2 px-4 rounded outline outline-1 outline-offset-[-1px] text-indigo-600 outline-indigo-600 flex justify-center text-sm font-normal items-center gap-1.5 w-full"
            imageSrc="/icons/rightArrow.svg"
            imageAlt="Right Arrow"
            label="View All Assignments"
            iconPosition="right"
            href="#"
            onClick={handleViewAll}
          />
        </div>
      )}

      {/* Assignment Details Modal */}
      {selectedAssignment && (
        <div className="fixed inset-0 z-[40] flex items-center justify-center p-4 bg-black bg-opacity-50 backdrop-blur-sm">
          <div className="relative">
            <LearnerAssignmentDetails
              onUploadClick={() => {}}
              assignmentDetails={assignmentDetails}
              loading={assignmentLoading}
              error={error}
              onClose={handleCloseDetails}
            />
          </div>
        </div>
      )}
    </div>
  );
}
