import { useState, useEffect, useCallback } from "react";

import MobileDropDownArrow from "@/atoms/MobileDropDownArrow";
import LoadingSpinner from "@/components/LoadingSpinner/LoadingSpinner";
import StatusHistoryItem from "@/components/StatusHistoryItems";

import { getStatusColor } from "../../helpers/statusHelper";
import { getAssignmentSubmissionHistories } from "../../services/apiCalls/assignment";
import { StatusHistoryProps, StatusHistoryData } from "./StatusHistory.types";
import styles from "./StatusHistory.module.css";

export default function StatusHistory({
  assignmentId,
  learnerEmail,
  trainerEmail,
  onRefresh,
}: StatusHistoryProps): JSX.Element {
  const [history, setHistory] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isCollapsed, setIsCollapsed] = useState(false);

  const handleToggleCollapse = () => {
    setIsCollapsed(!isCollapsed);
  };

  // Function to format date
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

  // Fetch status history
  const fetchStatusHistory = useCallback(async () => {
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

      const response = await getAssignmentSubmissionHistories(
        assignmentId,
        token,
        queryParams
      );

      if (response && Array.isArray(response)) {
        // Map API response to component format
        const mappedHistory = response.map((item: StatusHistoryData) => ({
          from: item.previous_status_name,
          to: item.new_status_name,
          fromColor: getStatusColor(item.previous_status_name),
          toColor: getStatusColor(item.new_status_name),
          date: formatDate(item.updated_at),
        }));
        setHistory(mappedHistory);
      } else {
        setHistory([]);
      }
    } catch (err) {
      setError("Failed to load status history");
      setHistory([]);
    } finally {
      setLoading(false);
    }
  }, [assignmentId, learnerEmail, trainerEmail]);

  useEffect(() => {
    fetchStatusHistory();
  }, [fetchStatusHistory]);

  useEffect(() => {
    onRefresh(fetchStatusHistory);
  }, [onRefresh, fetchStatusHistory]);

  return (
    <div className={`${styles.container} group`}>
      <div className={styles.header}>
        <div className={styles.title}>Status History</div>
        <div className={styles.mobileToggle}>
          <MobileDropDownArrow onClick={handleToggleCollapse} />
        </div>
      </div>

      {!isCollapsed && (
        <div>
          <div className={styles.divider} />

          <div className={styles.content}>
            {loading ? (
              <div className={styles.loadingState}>
                <LoadingSpinner />
              </div>
            ) : error ? (
              <div className={styles.errorState}>
                <div className={styles.errorText}>{error}</div>
              </div>
            ) : history.length === 0 ? (
              <div className={styles.emptyState}>
                <div className={styles.emptyText}>No update yet.</div>
              </div>
            ) : (
              <div className={styles.historyList}>
                {history.map((h) => (
                  <StatusHistoryItem
                    key={`status-${h.from}-${h.to}-${h.date}`}
                    {...h}
                  />
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
