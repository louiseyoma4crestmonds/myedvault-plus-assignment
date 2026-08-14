import { useState, useEffect } from "react";
import { useRouter } from "next/router";

import LoadingSpinner from "@/components/LoadingSpinner/LoadingSpinner";

import AssignmentPageTitle from "@/atoms/AssignmentPageTitle";
import LearnersBreadCrunIcon from "@/atoms/LearnersBreadCrunIcon";
import TickIcon from "@/atoms/TickIcon/TickIcon";
import SuccessModal from "@/molecules/SuccessModal/SuccessModal";
import { useScreenSize } from "@/hooks/screenSize";
import AppLayout from "src/Candidate/layouts/Course-library/AppLayout/AppLayout";
import ActivityHistory from "@/organisms/ActivityHistory";
import CommentOnSubmission from "@/organisms/CommentOnSubmission";
import StatusHistory from "@/organisms/StatusHistory";
import LearnerSubmittedAssignment from "@/organisms/learnerSubmittedAssignment";
import LearnerReUploadFileSubmission from "@/organisms/LearnerReUploadFileSubmission";
import { SubmissionData } from "@/organisms/LearnerReUploadFileSubmission/LearnerReUploadFileSubmission.types";
import { LoginProps } from "@/services/dataTypeDefinition.type";
import { getLearnerSubmission } from "../../../../services/apiCalls/assignment";

interface ApiResponse {
  status: string;
  data: SubmissionData;
}

export default function LearnerSubmission(props: LoginProps): JSX.Element {
  const { userData } = props;
  const router = useRouter();
  const { id } = router.query;
  const [submission, setSubmission] = useState<SubmissionData | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [successMessage, setSuccessMessage] = useState("");
  const [showEditModal, setShowEditModal] = useState(false);
  const [refreshKey, setRefreshKey] = useState(0);
  const [commentRefreshKey, setCommentRefreshKey] = useState(0);
  const [submittedRefreshKey, setSubmittedRefreshKey] = useState(0);
  const [isRefreshingSubmission, setIsRefreshingSubmission] = useState(false);
  const { isMobile } = useScreenSize();

  const handleShowSuccessModal = (isFileUpload = false) => {
    setSuccessMessage(
      isFileUpload
        ? "Assignment Edited\nSuccessfully!"
        : "Comment Provided\nsuccessly!"
    );
    setShowSuccessModal(true);
  };

  const handleCloseSuccessModal = () => {
    setShowSuccessModal(false);
    setRefreshKey((prev) => prev + 1);
  };

  const handleEditClick = () => {
    setShowEditModal(true);
  };

  const handleCloseEditModal = () => {
    setShowEditModal(false);
  };

  // Auto-close success modal after 1200ms
  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (showSuccessModal) {
      timer = setTimeout(() => {
        handleCloseSuccessModal();
      }, 1200);
    }
    return () => {
      if (timer) clearTimeout(timer);
    };
  }, [showSuccessModal]);

  useEffect(() => {
    const fetchSubmission = async () => {
      if (!id) return;

      setIsLoading(true);
      setError(null);

      try {
        const token = sessionStorage.getItem("token");
        if (!token) {
          throw new Error("No authentication token found");
        }

        const assignmentId =
          typeof id === "string" ? parseInt(id, 10) : Number(id);
        const response = (await getLearnerSubmission(
          assignmentId,
          token
        )) as ApiResponse;

        if (response?.status === "success" && response.data) {
          setSubmission(response.data);
        } else {
          throw new Error("No submission data received");
        }
      } catch (err) {
        const errorMessage =
          err instanceof Error ? err.message : "Failed to load submission";
        setError(errorMessage);
        if (process.env.NODE_ENV === "development") {
          // Error logging for development only
          // eslint-disable-next-line no-console
          console.error("Error fetching submission:", err);
        }
      } finally {
        setIsLoading(false);
      }
    };

    fetchSubmission();
  }, [id]);

  // Show loading state
  if (isLoading) {
    return (
      <AppLayout pageTitle="Assignments" userData={userData} title="Assignments">
        <div className="flex items-center justify-center min-h-[70vh]">
          <LoadingSpinner />
        </div>
      </AppLayout>
    );
  }

  if (isRefreshingSubmission && !showSuccessModal) {
    return (
      <AppLayout pageTitle="Assignments" userData={userData} title="Assignments">
        <div className="flex items-center justify-center min-h-[70vh]">
          <LoadingSpinner />
        </div>
      </AppLayout>
    );
  }

  // Show error state
  if (error) {
    return (
      <AppLayout pageTitle="Assignments" userData={userData} title="Assignments">
        <div className="flex flex-col items-center justify-center min-h-[60vh] p-4 text-center">
          <div className="text-red-500 mb-4">{error}</div>
          <div className="text-sm text-gray-400 mb-4">
            There was a problem loading the submission details.
          </div>
          <div className="flex gap-4">
            <button
              onClick={() => window.location.reload()}
              className="px-4 py-2 text-sm bg-blue-600 text-white rounded hover:bg-blue-700 transition-colors"
            >
              Try Again
            </button>
            <button
              onClick={() => router.back()}
              className="px-4 py-2 text-sm text-gray-600 hover:text-gray-800"
            >
              Go Back
            </button>
          </div>
        </div>
      </AppLayout>
    );
  }

  // Show no submission found state
  if (!submission) {
    return (
      <AppLayout pageTitle="Assignments" userData={userData} title="Assignments">
        <div className="flex flex-col items-center justify-center min-h-[60vh] p-4 text-center">
          <div className="text-gray-500 mb-4">No submission found</div>
          <button
            onClick={() => router.back()}
            className="px-4 py-2 text-sm text-blue-600 hover:text-blue-800"
          >
            ← Back to Assignments
          </button>
        </div>
      </AppLayout>
    );
  }

  const handleRefreshStatusHistory = async () => {
    const statusHistoryComponent = document.querySelector(
      '[data-cy="status-history"]'
    ) as HTMLElement;

    if (statusHistoryComponent) {
      statusHistoryComponent.dispatchEvent(
        new CustomEvent("refreshStatusHistory")
      );
    }

    setSubmission((prev) =>
      prev
        ? {
            ...prev,
            submission_status: {
              ...prev.submission_status,
              name: "Feedback Provided",
            },
          }
        : prev
    );
  };

  const handleKeyDown = (e: React.KeyboardEvent, action: () => void) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      action();
    }
  };

  return (
    <AppLayout pageTitle="Assignments" userData={userData} title="Assignments">
      <div className="relative">
        {/* Main Content with Blur Effect */}
        <div
          className={`overflow-y-auto max-h-[calc(100vh-8rem)] sm:max-h-[calc(100vh-5rem)] ${
            showEditModal ? "blur-sm pointer-events-none" : ""
          }`}
        >
          <div className="sm:m-2">
            <div className="relative sm:items-center sm:justify-between text-left text-[20px] text-[#3c3c3c] m-4">
              <div className="self-stretch inline-flex justify-start items-center gap-2 mb-4">
                <LearnersBreadCrunIcon href="/assignment/learner/overview" />
                <AssignmentPageTitle
                  className="font-bold text-3xl"
                  title="Assignments"
                />
              </div>

              <div
                className={`w-full my-4 ${isMobile ? "flex-col space-y-6" : "inline-flex justify-start items-start gap-6"}`}
              >
                <div className="w-full inline-flex flex-col justify-start items-start gap-6">
                  {isRefreshingSubmission ? (
                    <div className="flex items-center justify-center min-h-[12rem]">
                      <LoadingSpinner />
                    </div>
                  ) : (
                    <LearnerSubmittedAssignment
                      key={`learner-submitted-${submittedRefreshKey}`}
                      submissionData={submission}
                      onEditClick={handleEditClick}
                    />
                  )}
                  <CommentOnSubmission
                    key={`comment-section-${commentRefreshKey}`}
                    onShowSuccessModal={handleShowSuccessModal}
                    assignmentId={submission?.assignment}
                    trainerEmail={submission?.trainer_email}
                    onRefreshStatusHistory={handleRefreshStatusHistory}
                  />
                </div>
                <div className="inline-flex flex-col justify-start items-start gap-6">
                  <StatusHistory
                    assignmentId={submission?.assignment}
                    trainerEmail={submission?.trainer_email}
                    onRefresh={(fetchStatusHistory) => {
                      if (typeof fetchStatusHistory === "function") {
                        fetchStatusHistory();
                      }
                    }}
                  />
                  <ActivityHistory
                    key={`activity-history-${refreshKey}`}
                    assignmentId={submission?.assignment}
                    trainerEmail={submission?.trainer_email}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Success Modal - Outside the blurred container */}
        {showSuccessModal && (
          <SuccessModal
            onClose={handleCloseSuccessModal}
            icon={<TickIcon />}
            message={
              <>
                {successMessage.split("\n").map((line, idx, arr) => {
                  const lineKey = `${line.substring(0, 10)}-${line.length}-${idx}`;
                  return (
                    <span key={`success-msg-${lineKey}`}>
                      {line}
                      {idx < arr.length - 1 && <br />}
                    </span>
                  );
                })}
              </>
            }
          />
        )}

        {/* Edit Modal - Outside the blurred container */}
        {showEditModal && (
          <>
            <div
              className="fixed inset-0 z-40 bg-black/50 backdrop-blur-sm"
              onClick={handleCloseEditModal}
              onKeyDown={(e) => handleKeyDown(e, handleCloseEditModal)}
              role="button"
              tabIndex={0}
              aria-label="Close modal"
            />
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
              <LearnerReUploadFileSubmission
                onClose={handleCloseEditModal}
                onSubmitClick={() => {
                  setShowEditModal(false);
                  setIsRefreshingSubmission(true);
                }}
                assignmentId={submission?.assignment ?? null}
                submissionId={submission?.id ?? null}
                submissionData={submission}
                submittedFile={
                  submission
                    ? {
                        file: submission.file,
                        file_name: submission.file_name,
                        file_size: submission.file_size,
                      }
                    : null
                }
                onUploadBackendComplete={async () => {
                  setIsRefreshingSubmission(true);
                  if (!id) {
                    setIsRefreshingSubmission(false);
                    return;
                  }
                  try {
                    const token = sessionStorage.getItem("token");
                    if (!token) {
                      setIsRefreshingSubmission(false);
                      return;
                    }
                    const assignmentId =
                      typeof id === "string" ? parseInt(id, 10) : Number(id);
                    const response = (await getLearnerSubmission(
                      assignmentId,
                      token
                    )) as ApiResponse;
                    if (response?.status === "success" && response.data) {
                      setSubmission(response.data);
                      setCommentRefreshKey((prev) => prev + 1);
                      setSubmittedRefreshKey((prev) => prev + 1);
                    }
                  } catch (err) {
                    // Error is intentionally ignored in production
                    // In a production environment, you would typically log this to an error tracking service
                  } finally {
                    handleShowSuccessModal(true);
                    setIsRefreshingSubmission(false);
                  }
                }}
              />
            </div>
          </>
        )}
      </div>
    </AppLayout>
  );
}
