import { useState, useEffect, useCallback } from "react";
import { useRouter } from "next/router";
import AssignmentPageTitle from "@/atoms/AssignmentPageTitle";
import ButtonWithoutFillColor from "@/atoms/ButtonWithoutFillColor";
import { useScreenSize } from "@/hooks/screenSize";
import { truncate } from "@/helpers/truncate";
import NewTrainerLayout from "@/layouts/NewTrainerLayout";
import BreadCrum from "@/molecules/BreadCrum";
import ActivityHistory from "@/organisms/ActivityHistory";
import CommentOnSubmission from "@/organisms/CommentOnSubmission";
import StatusHistory from "@/organisms/StatusHistory";
import SubmittedAssignmentInfo from "@/organisms/SubmittedAssignmentInfo";
import AssignmentApproved from "@/molecules/AssignmentApproved";
import SuccessModal from "@/molecules/SuccessModal/SuccessModal";
import TickIcon from "@/atoms/TickIcon";
import {
  approveSubmission,
  getLearnerSubmission,
} from "@/services/apiCalls/assignment";

interface SubmissionData {
  id: number;
  submission_status_name: string;
  file: string | null;
  url_text: string | null;
  submitted_date: string;
  submitted: string;
  file_size: string;
  is_deleted: boolean;
  assignment: number;
  learner: number;
  Submission_status: number;
  learner_name: string;
  learner_email?: string;
  first_submitted_date: string;
  updated_date: string;
  file_extension: string | null;
  file_name: string | null;
  isNew?: boolean;
}

export default function SpecificSubmission(): JSX.Element {
  const router = useRouter();
  const { id } = router.query;
  const [submission, setSubmission] = useState<SubmissionData | null>(null);
  const [assignmentData, setAssignmentData] = useState<any>(null);
  const [isApproved, setIsApproved] = useState(false);
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [isApproving, setIsApproving] = useState(false);
  const [lastAction, setLastAction] = useState<"comment" | "feedback">(
    "feedback"
  );
  const [refreshKey, setRefreshKey] = useState(0);
  const [isFormActive, setIsFormActive] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const { isMobile } = useScreenSize();

  const handleShowSuccessModal = (
    action: "comment" | "feedback" = "feedback"
  ) => {
    setLastAction(action);
    setShowSuccessModal(true);
  };

  const handleCloseSuccessModal = useCallback(() => {
    if (showSuccessModal) {
      setShowSuccessModal(false);
      setTimeout(() => {
        setRefreshKey((prev) => prev + 1);
      }, 100);
    }
  }, [showSuccessModal]);

  const handleApproveSubmission = async () => {
    if (!assignmentData?.id || !submission?.learner_email) {
      return;
    }

    setIsApproving(true);
    try {
      const token = sessionStorage.getItem("token");
      if (!token) {
        return;
      }

      const result: any = await approveSubmission(assignmentData.id, token, {
        learner_email: submission.learner_email,
      });

      if (result) {
        setIsApproved(true);

        setSubmission((prev) => {
          if (!prev) return prev;
          return {
            ...prev,
            submission_status_name: "Approved",
            isNew: false,
          };
        });
        const statusHistoryComponent = document.querySelector(
          '[data-cy="status-history"]'
        );
        if (statusHistoryComponent) {
          statusHistoryComponent.dispatchEvent(
            new CustomEvent("refreshStatusHistory")
          );
        }
      } else {
        // Failed to approve submission
      }
      setIsApproving(false);
    } catch (err) {
      // Error handling without console
      if (process.env.NODE_ENV === "development") {
        // Error is handled silently in production
      }
    } finally {
      setIsApproving(false);
    }
  };

  useEffect(() => {
    const fetchSubmissionData = async () => {
      const { id: idFromQuery } = router.query;
      if (!idFromQuery || Array.isArray(idFromQuery)) return;

      const submissionId = parseInt(idFromQuery, 10);
      const token = sessionStorage.getItem("token");

      if (!token) {
        setError("Authentication token not found");
        setIsLoading(false);
        return;
      }

      // Get assignment data and learner ID from sessionStorage
      const allSubmissionsData = sessionStorage.getItem("allSubmissionsData");
      let assignmentId: number | null = null;
      let learnerId: number | null = null;
      let sessionStorageSubmission: SubmissionData | null = null;

      if (allSubmissionsData) {
        try {
          const parsedData = JSON.parse(allSubmissionsData);
          setAssignmentData(parsedData.assignment);
          assignmentId = parsedData.assignment?.id;

          // Find the submission to get learner ID and email
          const allSubmissions = [
            ...(parsedData.pending || []),
            ...(parsedData.feedback || []),
            ...(parsedData.approved || []),
          ];

          const foundSubmission = allSubmissions.find(
            (sub: SubmissionData) => sub.id === submissionId
          );

          if (foundSubmission) {
            learnerId = foundSubmission.learner;
            sessionStorageSubmission = foundSubmission;
          }
        } catch (parseError) {
          // Error handling without console
          if (process.env.NODE_ENV === "development") {
            // Error is handled silently in production
          }
        }
      }

      // Fetch fresh submission data from API
      if (assignmentId && learnerId && sessionStorageSubmission) {
        try {
          setIsLoading(true);
          const submissionData = await getLearnerSubmission(
            assignmentId,
            token,
            learnerId
          );

          if (submissionData && submissionData.data) {
            const apiData = submissionData.data;

            // Map API response to SubmissionData interface
            // Use learner_email and learner_name from sessionStorage since API doesn't provide them
            const mappedSubmission: SubmissionData = {
              id: apiData.id,
              submission_status_name:
                apiData.submission_status?.name || "Unknown",
              file: apiData.file,
              url_text: apiData.url_text,
              submitted_date: apiData.submitted_date,
              submitted: apiData.submitted,
              file_size: apiData.file_size || apiData.size_display,
              is_deleted: apiData.is_deleted || false,
              assignment: apiData.assignment,
              learner: apiData.learner,
              Submission_status: apiData.submission_status?.id,
              learner_name: sessionStorageSubmission.learner_name,
              learner_email: sessionStorageSubmission.learner_email,
              first_submitted_date:
                apiData.first_submitted_date || apiData.submitted_date,
              updated_date: apiData.updated_at || apiData.updated_date,
              file_extension:
                apiData.file_extension ||
                (apiData.submission_type === "url" ? "url" : null),
              file_name: apiData.file_name,
              isNew: apiData.isNew || false,
            };

            setSubmission(mappedSubmission);
            setError(null);
          } else {
            setError("Failed to fetch submission data");
          }
        } catch (fetchError) {
          // Error handling without console
          if (process.env.NODE_ENV === "development") {
            // Error is handled silently in production
          }
          setError("An error occurred while fetching submission data");
        } finally {
          setIsLoading(false);
        }
      } else {
        setError("Assignment ID or Learner ID not found");
        setIsLoading(false);
      }
    };

    fetchSubmissionData();
  }, [id, router.query]);

  useEffect(() => {
    if (showSuccessModal) {
      const timer = setTimeout(() => {
        handleCloseSuccessModal();
      }, 1200);
      return () => clearTimeout(timer);
    }
  }, [showSuccessModal, handleCloseSuccessModal]);

  useEffect(() => {
    const handleRefreshSubmissionInfo = async () => {
      const token = sessionStorage.getItem("token");
      if (!token) {
        return;
      }
      const assignmentId = assignmentData?.id;
      const learnerId = submission?.learner;
      if (!assignmentId || !learnerId) {
        return;
      }
      getLearnerSubmission(assignmentId, token, learnerId)
        .then((submissionData) => {
          if (submissionData && submissionData.data) {
            const apiData = submissionData.data;
            const mappedSubmission: SubmissionData = {
              id: apiData.id,
              submission_status_name:
                apiData.submission_status?.name || "Unknown",
              file: apiData.file,
              url_text: apiData.url_text,
              submitted_date: apiData.submitted_date,
              submitted: apiData.submitted,
              file_size: apiData.file_size || apiData.size_display,
              is_deleted: apiData.is_deleted || false,
              assignment: apiData.assignment,
              learner: apiData.learner,
              Submission_status: apiData.submission_status?.id,
              learner_name: submission?.learner_name || "",
              learner_email: submission?.learner_email,
              first_submitted_date:
                apiData.first_submitted_date || apiData.submitted_date,
              updated_date: apiData.updated_at || apiData.updated_date,
              file_extension:
                apiData.file_extension ||
                (apiData.submission_type === "url" ? "url" : null),
              file_name: apiData.file_name,
              isNew: apiData.isNew || false,
            };
            setSubmission(mappedSubmission);
          }
        })
        .catch(() => undefined);
    };

    document.addEventListener(
      "refresh-submission-info",
      handleRefreshSubmissionInfo as EventListener
    );
    return () => {
      document.removeEventListener(
        "refresh-submission-info",
        handleRefreshSubmissionInfo as EventListener
      );
    };
  }, [
    assignmentData?.id,
    submission?.learner,
    submission?.learner_email,
    submission?.learner_name,
  ]);

  if (isLoading) {
    return (
      <NewTrainerLayout>
        <div className="flex items-center justify-center h-screen">
          <p>Loading submission data...</p>
        </div>
      </NewTrainerLayout>
    );
  }

  if (error || !submission) {
    return (
      <NewTrainerLayout>
        <div className="flex items-center justify-center h-screen">
          <div className="text-center">
            <p className="text-red-600 mb-4">
              {error || "Submission not found"}
            </p>
            <button
              onClick={() => router.back()}
              className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
            >
              Go Back
            </button>
          </div>
        </div>
      </NewTrainerLayout>
    );
  }

  return (
    <NewTrainerLayout>
      <BreadCrum
        items={[
          {
            label: "Assignment",
            href: "/assignment/trainer/assignment-overview",
          },
          {
            label: isMobile
              ? truncate(assignmentData?.title || "Assignment title", 15)
              : assignmentData?.title || "Assignment title",
            href: assignmentData?.id
              ? `/assignment/trainer/assignment-detail/${assignmentData.id}`
              : undefined,
          },
          {
            label: isMobile
              ? truncate(submission?.learner_name || "Student name", 15)
              : submission?.learner_name || "Student name",
          },
        ]}
      />

      <div
        data-cy="assignment-detail-page"
        className={`overflow-y-auto max-h-[calc(100vh-11rem)] sm:max-h-[calc(100vh-8rem)] ${
          isApproved || showSuccessModal ? "blur-sm pointer-events-none" : ""
        }`}
      >
        <div className="sm:m-2">
          <div className="relative sm:items-center sm:justify-between text-left text-[20px] text-[#3c3c3c] m-4">
            <div
              className={`w-full ${isMobile ? "flex-col space-y-4" : "inline-flex justify-between"} items-center`}
            >
              <AssignmentPageTitle
                className="text-2xl"
                title={submission?.learner_name || "Loading..."}
              />
              {!["Approved", "Feedback Provided"].some(
                (status) =>
                  status.toLowerCase() ===
                  submission?.submission_status_name?.toLowerCase()
              ) &&
                !isFormActive && (
                  <ButtonWithoutFillColor
                    className={`text-center text-white text-base font-normal px-8 py-3.5 bg-green-600 rounded flex justify-center items-center gap-2.5 ${isMobile ? "w-full" : "w-52"}`}
                    label={isApproving ? "Approving..." : "Approve"}
                    onClick={handleApproveSubmission}
                    disabled={isApproving}
                    dataCy="approve-submission-button"
                  />
                )}
            </div>

            <div
              className={`w-full my-4 ${isMobile ? "flex-col space-y-6" : "inline-flex justify-start items-start gap-6"}`}
            >
              <div className="w-full inline-flex flex-col justify-start items-start gap-6">
                <SubmittedAssignmentInfo submission={submission} />
                <CommentOnSubmission
                  onShowSuccessModal={() => handleShowSuccessModal("comment")}
                  onFeedbackSuccess={() => handleShowSuccessModal("feedback")}
                  assignmentId={assignmentData?.id}
                  learnerEmail={submission?.learner_email}
                  learnerName={submission?.learner_name}
                  submissionStatus={submission?.submission_status_name}
                  onFormActive={setIsFormActive}
                  onRefreshStatusHistory={async (isFeedback) => {
                    const statusHistoryComponent = document.querySelector(
                      '[data-cy="status-history"]'
                    );
                    if (statusHistoryComponent) {
                      statusHistoryComponent.dispatchEvent(
                        new CustomEvent("refreshStatusHistory")
                      );
                    }

                    if (isFeedback) {
                      setSubmission((prev) => {
                        if (!prev) return prev;
                        return {
                          ...prev,
                          submission_status_name: "Feedback Provided",
                          isNew: false,
                        };
                      });
                    }
                  }}
                />
              </div>
              <div className="inline-flex flex-col justify-start items-start gap-6">
                <StatusHistory
                  assignmentId={assignmentData?.id}
                  learnerEmail={submission?.learner_email}
                  onRefresh={(fetchStatusHistory) => {
                    fetchStatusHistory();
                  }}
                />
                <ActivityHistory
                  key={`activity-history-${refreshKey}`}
                  assignmentId={assignmentData?.id}
                  learnerEmail={submission?.learner_email}
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Modals */}
      {isApproved && (
        <div className="fixed inset-0 z-50 flex justify-center items-center bg-black bg-opacity-30">
          <AssignmentApproved closeModal={() => setIsApproved(false)} />
        </div>
      )}
      {showSuccessModal && (
        <SuccessModal
          onClose={handleCloseSuccessModal}
          icon={<TickIcon />}
          message={
            <>
              {lastAction === "comment" ? "Comment" : "Feedback"} Provided
              <br />
              successfully!
            </>
          }
        />
      )}
    </NewTrainerLayout>
  );
}
