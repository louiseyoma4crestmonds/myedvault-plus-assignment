import { useState, useEffect } from "react";
import MobileDropDownArrow from "@/atoms/MobileDropDownArrow";
import LoadingSpinner from "@/components/LoadingSpinner/LoadingSpinner";
import ActivityItem from "@/components/ActivitiesItem";
import { getAssignmentActivityHistories } from "../../services/apiCalls/assignment";
import { ActivityHistoryProps } from "./ActivityHistory.types";
import styles from "./ActivityHistory.module.css";

export default function ActivityHistory({
  assignmentId,
  learnerEmail,
  trainerEmail,
}: ActivityHistoryProps): JSX.Element {
  const [activities, setActivities] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isCollapsed, setIsCollapsed] = useState(false);

  const handleToggleCollapse = () => {
    setIsCollapsed(!isCollapsed);
  };

  const formatDate = (dateString: string) => {
    try {
      const date = new Date(dateString);
      return date
        .toLocaleDateString("en-GB", {
          day: "2-digit",
          month: "2-digit",
          year: "numeric",
          hour: "2-digit",
          minute: "2-digit",
          hour12: true,
        })
        .replace(",", "");
    } catch {
      return dateString;
    }
  };

  // Fetch activity history
  useEffect(() => {
    const fetchActivityHistory = async () => {
      // Need either learnerEmail (for trainer) or trainerEmail (for learner)
      if (!assignmentId || (!learnerEmail && !trainerEmail)) return;

      setLoading(true);
      setError(null);

      try {
        const token = sessionStorage.getItem("token");
        if (!token) {
          setError("Authentication token not found");
          return;
        }

        // Build query params based on which email is provided
        const queryParams: { learner_email?: string; trainer_email?: string } =
          {};
        if (learnerEmail) {
          queryParams.learner_email = learnerEmail;
        }
        if (trainerEmail) {
          queryParams.trainer_email = trainerEmail;
        }

        const response = await getAssignmentActivityHistories(
          assignmentId,
          token,
          queryParams
        );

        if (response && Array.isArray(response)) {
          // Map API response to component format
          const mappedActivities = response.map((item: any) => ({
            label: item.action_type,
            timestamp: formatDate(item.timestamp),
          }));
          setActivities(mappedActivities);
        } else {
          setActivities([]);
        }
      } catch (err) {
        setError("Failed to load activity history");
        setActivities([]);
      } finally {
        setLoading(false);
      }
    };

    fetchActivityHistory();
  }, [assignmentId, learnerEmail, trainerEmail]);

  return (
    <div className={`${styles.container} group`}>
      {/* Header */}
      <div className={styles.header}>
        <div className={styles.title}>Activity History</div>
        <div className={styles.mobileToggle}>
          <MobileDropDownArrow onClick={handleToggleCollapse} />
        </div>
      </div>

      {!isCollapsed && (
        <>
          <div className={styles.divider} />

          {/* Scrollable list */}
          <div className={styles.activitiesList}>
            {loading ? (
              <div className={styles.loadingState}>
                <LoadingSpinner />
              </div>
            ) : error ? (
              <div className={styles.errorState}>
                <div className={styles.errorText}>{error}</div>
              </div>
            ) : activities.length === 0 ? (
              <div className={styles.emptyState}>
                <div className={styles.emptyText}>No update yet.</div>
              </div>
            ) : (
              activities.map((act) => (
                <ActivityItem
                  key={`activity-${act.label}-${act.timestamp}`}
                  {...act}
                />
              ))
            )}
          </div>
        </>
      )}
    </div>
  );
}
