import { KeyboardEvent } from "react";
import styles from "./AssignmentSubmissionStatus.module.css";

interface Props {
  activeStatus: "pending" | "feedback" | "approved";
  setActiveStatus: (status: "pending" | "feedback" | "approved") => void;
  pendingCount?: number;
  feedbackCount?: number;
  approvedCount?: number;
}

export default function AssignmentSubmissionStatus({
  activeStatus,
  setActiveStatus,
  pendingCount = 0,
  feedbackCount = 0,
  approvedCount = 0,
}: Props): JSX.Element {
  const handleKeyDown = (
    e: KeyboardEvent<HTMLDivElement>,
    status: "pending" | "feedback" | "approved"
  ) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      setActiveStatus(status);
    }
  };

  return (
    <div
      className={styles.style1}
      role="tablist"
      aria-label="Assignment submission status"
    >
      <div className={styles.style2}>
        <div
          role="tab"
          tabIndex={0}
          aria-selected={activeStatus === "pending"}
          className={`${styles.style3} ${activeStatus === "pending" ? styles.style4 : ""}`}
          onClick={() => setActiveStatus("pending")}
          onKeyDown={(e) => handleKeyDown(e, "pending")}
        >
          <div className={styles.chipText}>Pending Review ({pendingCount})</div>
        </div>

        <div
          role="tab"
          tabIndex={0}
          aria-selected={activeStatus === "feedback"}
          className={`${styles.style3} ${activeStatus === "feedback" ? styles.style4 : ""}`}
          onClick={() => setActiveStatus("feedback")}
          onKeyDown={(e) => handleKeyDown(e, "feedback")}
        >
          <div className={styles.style5}>
            Feedback Provided ({feedbackCount})
          </div>
        </div>

        <div
          role="tab"
          tabIndex={0}
          aria-selected={activeStatus === "approved"}
          className={`${styles.style3} ${activeStatus === "approved" ? styles.style4 : ""}`}
          onClick={() => setActiveStatus("approved")}
          onKeyDown={(e) => handleKeyDown(e, "approved")}
        >
          <div className={styles.style5}>Approved ({approvedCount})</div>
        </div>
      </div>
    </div>
  );
}
