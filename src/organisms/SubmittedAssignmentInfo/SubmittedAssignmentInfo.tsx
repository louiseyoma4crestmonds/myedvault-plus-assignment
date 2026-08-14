import FileDetail from "@/molecules/FileDetail";
import LoadingSpinner from "@/components/LoadingSpinner/LoadingSpinner";
import { useScreenSize } from "@/hooks/screenSize";
import { getStatusColor } from "src/helpers/statusHelper";
import { formatFileSize } from "src/helpers/formatFileSize";
import { Props } from "./SubmittedAssignmentInfo.types";
import styles from "./SubmittedAssignmentInfo.module.css";

export default function SubmittedAssignmentInfo({
  submission,
}: Props): JSX.Element {
  const { isMobile } = useScreenSize();
  const isLoading = !submission;

  if (isLoading) {
    return <LoadingSpinner />;
  }

  return (
    <div className={styles.container}>
      <div className={styles.content}>
        <FileDetail
          // fileName={submission?.file_name || "No file uploaded"}
          fileName={
            submission?.file_extension === "url"
              ? submission?.url_text || "No URL provided"
              : submission?.file_name || "No file uploaded"
          }
          fileType={submission?.file_extension || "Unknown"}
          fileUrl={submission?.file || undefined}
          fileSize={formatFileSize(submission?.file_size || null)}
          submissionId={submission?.id}
          isNew={submission?.isNew === true}
        />
        <div className={styles.content}>
          <div className={styles.divider} />
          <div className={styles.infoSection}>
            <div
              className={`${isMobile ? styles.infoContainerMobile : styles.infoContainer}`}
            >
              <div className={styles.statusContainer}>
                <div className={styles.statusLabel}>Status:</div>
                <div
                  className={`${styles.statusBadge} ${getStatusColor(submission?.submission_status_name || "Unknown")}`}
                >
                  <div className={styles.statusText}>
                    {submission?.submission_status_name || "Unknown"}
                  </div>
                </div>
              </div>
              <div className={styles.dateContainer}>
                <div className={styles.dateLabel}>Date Uploaded:</div>
                <div className={styles.dateValue}>
                  {submission?.submitted_date
                    ? new Date(submission.submitted_date)
                        .toLocaleDateString("en-GB", {
                          day: "2-digit",
                          month: "2-digit",
                          year: "numeric",
                          hour: "2-digit",
                          minute: "2-digit",
                          hour12: true,
                        })
                        .replace(",", "")
                    : "Not available"}
                </div>
              </div>
              <div className={styles.dateContainer}>
                <div className={styles.dateLabel}>Last Updated:</div>
                <div className={styles.dateValue}>
                  {submission?.updated_date
                    ? new Date(submission.updated_date)
                        .toLocaleDateString("en-GB", {
                          day: "2-digit",
                          month: "2-digit",
                          year: "numeric",
                          hour: "2-digit",
                          minute: "2-digit",
                          hour12: true,
                        })
                        .replace(",", "")
                    : "Not available"}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
