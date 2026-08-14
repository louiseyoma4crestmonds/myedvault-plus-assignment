import Image from "next/image";
import LoadingSpinner from "@/components/LoadingSpinner/LoadingSpinner";
import AssignmentPageTitle from "@/atoms/AssignmentPageTitle";
import ButtonWithoutFillColor from "@/atoms/ButtonWithoutFillColor";
import DetailStatus from "@/atoms/DetailStatus";
import FileDetail from "@/molecules/FileDetail";
import { formatToDisplayDate } from "../../helpers/dateUtils";
import { formatFileSize } from "../../helpers/formatFileSize";
import { LearnerAssignmentDetailsProps } from "./LearnerAssignmentDetails.types";
import styles from "./LearnerAssignmentDetails.module.css";

export default function LearnerAssignmentDetails({
  onUploadClick,
  assignmentDetails,
  loading,
  onClose,
  error,
}: LearnerAssignmentDetailsProps): JSX.Element {
  if (loading) {
    return <LoadingSpinner />;
  }

  if (error) {
    return (
      <div className={styles.errorContainer}>
        <div className={styles.errorText}>Error: {error}</div>
      </div>
    );
  }

  return (
    <div className={styles.container}>
      {/* Header */}
      <div className={styles.header}>
        <AssignmentPageTitle
          className="justify-start text-neutral-800 text-lg font-bold leading-relaxed mb-2"
          title="Assignment Details"
        />
      </div>
      {/* Close Button (always visible) */}
      {onClose && (
        <div
          className={styles.closeButton}
          onClick={onClose}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") onClose();
          }}
        >
          <Image width={24} height={24} alt="Close" src="/icons/x.svg" />
        </div>
      )}

      <div className={styles.divider} />

      {/* Scrollable Content */}
      <div className={styles.content}>
        <div className={styles.detailsSection}>
          {/* Title & Course */}
          <div className={styles.titleSection}>
            <div className={styles.infoRow}>
              <div className={styles.label}>Title:</div>
              <div className={styles.value}>
                {assignmentDetails?.title || "N/A"}
              </div>
            </div>
            <div className={styles.infoRowStart}>
              <div className={styles.label}>Course:</div>
              <div className={styles.value}>
                {assignmentDetails?.course || "N/A"}
              </div>
            </div>
          </div>

          {/* Description */}
          <div className={styles.descriptionSection}>
            <div className={styles.descriptionContainer}>
              <div className={styles.label}>Description:</div>
              <div className={styles.descriptionText}>
                {assignmentDetails?.description || "No description available."}
              </div>
            </div>
            {assignmentDetails?.upload_file && (
              <FileDetail
                fileName={
                  assignmentDetails.upload_file.file_name ||
                  assignmentDetails.upload_file.name ||
                  "Assignment File"
                }
                fileSize={
                  assignmentDetails.upload_file.file_size
                    ? formatFileSize(assignmentDetails.upload_file.file_size)
                    : assignmentDetails.upload_file.size_display ||
                      "Size not available"
                }
                fileType={
                  assignmentDetails.upload_file.mime_type ||
                  assignmentDetails.upload_file.type ||
                  ""
                }
                fileUrl={encodeURI(
                  (
                    (assignmentDetails.upload_file as any).file_url ||
                    (assignmentDetails.upload_file as any).url ||
                    ""
                  )
                    .toString()
                    .trim()
                    .replace(/`/g, "")
                )}
                assignmentId={assignmentDetails.id}
              />
            )}
          </div>

          {/* Status */}
          <div className={styles.statusSection}>
            <div className={styles.statusContainer}>
              <div className={styles.statusLabel}>Status:</div>
              <DetailStatus
                status={assignmentDetails?.submission_status_name || "Unknown"}
              />
            </div>
          </div>

          {/* Deadline */}
          <div className={styles.deadlineSection}>
            <div className={styles.infoRowStart}>
              <div className={styles.deadlineLabel}>Submission Deadline:</div>
              <div className={styles.deadlineValue}>
                {formatToDisplayDate(
                  assignmentDetails?.deadline_date,
                  "No deadline set"
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Footer Buttons */}
      <div className={styles.footerDivider} />
      <div className={styles.footer}>
        {assignmentDetails?.submission_status_name &&
        ["approved", "pending review", "feedback provided"].includes(
          assignmentDetails.submission_status_name.toLowerCase()
        ) ? (
          <ButtonWithoutFillColor
            onClick={() => {
              window.location.href = `/assignment/learner/submission/${assignmentDetails.id}`;
            }}
            label="View Submission"
            className={styles.uploadButton}
            dataCy="view-submission"
          />
        ) : (
          <ButtonWithoutFillColor
            onClick={onUploadClick}
            label="Upload Submission"
            dataCy="upload-submission"
            className={styles.uploadButton}
          />
        )}
      </div>
    </div>
  );
}
