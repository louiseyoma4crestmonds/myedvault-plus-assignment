import { useState, useEffect } from "react";
import { useRouter } from "next/router";

import ButtonWithoutFillColor from "@/atoms/ButtonWithoutFillColor";
import { useScreenSize } from "@/hooks/screenSize";
import FileDetail from "@/molecules/FileDetail";

import { getStatusColor } from "src/helpers/statusHelper";
import { formatFileSize } from "src/helpers/formatFileSize";
import { getLearnerSubmission } from "../../services/apiCalls/assignment";

import styles from "./learnerSubmittedAssignment.module.css";

interface SubmissionData {
  id: number;
  submission_status: {
    id: number;
    name: string;
  };
  file: string | null;
  file_name: string | null;
  file_size: number;
  is_deleted: boolean;
  assignment: number;
  learner: number;
  submitted: string;
  submitted_date: string;
  updated_at: string;
  updated_date?: string;
  url_text: string | null;
  isNew?: boolean;
}

interface ApiResponse {
  status: string;
  data: SubmissionData;
}

interface LearnerSubmittedAssignmentProps {
  submissionId?: number;
  submissionData?: SubmissionData | null;
  onEditClick?: () => void;
}

export default function LearnerSubmittedAssignment({
  submissionId: propSubmissionId,
  submissionData,
  onEditClick,
}: LearnerSubmittedAssignmentProps): JSX.Element {
  const { isMobile } = useScreenSize();
  const router = useRouter();
  const [submission, setSubmission] = useState<SubmissionData | null>(
    submissionData || null
  );
  const [loading, setLoading] = useState(!submissionData);
  const [error, setError] = useState<string | null>(null);

  // Update submission when submissionData prop changes or when router query updates
  useEffect(() => {
    if (submissionData) {
      setSubmission(submissionData);
      setLoading(false);
    }
  }, [submissionData]);

  useEffect(() => {
    // Get the most up-to-date submissionId from props or router
    const currentSubmissionId =
      propSubmissionId || (router.query.id as string) || undefined;

    // Only fetch if no submissionData was provided and we have a valid submissionId
    if (!submissionData && currentSubmissionId) {
      const fetchSubmission = async () => {
        try {
          setLoading(true);
          const token = sessionStorage.getItem("token");

          if (!token) {
            throw new Error("No authentication token found");
          }

          const response = (await getLearnerSubmission(
            Number(currentSubmissionId),
            token
          )) as ApiResponse;

          if (response?.status === "success" && response.data) {
            setSubmission(response.data);
          } else {
            throw new Error("No submission data received");
          }
        } catch (err) {
          setError("Failed to load submission details");
        } finally {
          setLoading(false);
        }
      };

      fetchSubmission();
    }
  }, [propSubmissionId, submissionData, router.query.id]);

  if (loading) {
    return (
      <div className="p-4 text-center text-gray-500">
        Loading submission details...
      </div>
    );
  }

  if (error) {
    return <div className="p-4 text-red-500">{error}</div>;
  }

  if (!submission) {
    return (
      <div className="p-4 text-gray-500">No submission data available</div>
    );
  }

  // Check if submission is URL or file
  const isUrlSubmission = submission?.url_text && !submission?.file;

  return (
    <div className={styles.container}>
      <div className={styles.content}>
        <FileDetail
          fileName={
            isUrlSubmission
              ? (() => {
                  const url = submission.url_text?.trim() || "";
                  return url.length > 30
                    ? `${url.substring(0, 30)}...`
                    : url || "No URL provided";
                })()
              : submission?.file_name || "No file uploaded"
          }
          fileType={
            isUrlSubmission
              ? "URL"
              : submission?.file_name?.split(".").pop()?.toUpperCase() ||
                "UNKNOWN"
          }
          fileUrl={
            isUrlSubmission
              ? submission?.url_text?.trim() || undefined
              : submission?.file || undefined
          }
          fileSize={
            isUrlSubmission
              ? undefined
              : formatFileSize(submission?.file_size?.toString() || null)
          }
          buttonLabel="View"
          buttonIconSrc=""
          isNew={submission?.isNew === true}
        />
        <div className={styles.content}>
          <div className={styles.infoSection}>
            <div
              className={`${isMobile ? styles.infoContainerMobile : styles.infoContainer}`}
            >
              <div className={styles.statusContainer}>
                <div className={styles.statusLabel}>Status:</div>
                <div
                  className={`${styles.statusBadge} ${getStatusColor(submission?.submission_status?.name || "Unknown")}`}
                >
                  <div className={styles.statusText}>
                    {submission?.submission_status?.name || "Unknown"}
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
                  {submission?.updated_date || submission?.updated_at
                    ? new Date(submission.updated_date || submission.updated_at)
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

          <div className={styles.divider} />

          {submission?.submission_status?.name?.toLowerCase() ===
            "feedback provided" && (
            <div className="flex justify-end w-full">
              <ButtonWithoutFillColor
                dataCy="edit-assignment"
                className="px-6 py-3 text-sm font-normal rounded outline text-indigo-600 outline-1 outline-offset-[-1px] outline-indigo-600 inline-flex justify-center items-center gap-2.5"
                label="Edit Assignment"
                onClick={onEditClick}
              />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
