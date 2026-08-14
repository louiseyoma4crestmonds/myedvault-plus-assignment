import { useCallback, useEffect, useState } from "react";
import { useRouter } from "next/router";
import AssignmentPageTitle from "@/atoms/AssignmentPageTitle";
import AssignmentSubmissionStatus from "@/atoms/AssignmentSubmissionStatus";
import TickIcon from "@/atoms/TickIcon";
import { useScreenSize } from "@/hooks/screenSize";
import NewTrainerLayout from "@/layouts/NewTrainerLayout";
import FileTypeSort from "@/molecules/FileTypeSort";
import NoSubmissionForAssignment from "@/molecules/NoSubmissionForAssignment/NoSubmissionForAssignment";
import PreDeleteModal from "@/molecules/PreDeleteModal";
import SuccessModal from "@/molecules/SuccessModal";
import AssignmentDetail from "@/organisms/AssignmentDetail";
import SubmissionApproved from "@/organisms/SubmissionApproved";
import SubmissionFeedbackProvided from "@/organisms/SubmissionFeedbackProvided/SubmissionFeedbackProvided";
import SubmissionPendingReview from "@/organisms/SubmissionPendingReview";
import AssignmentSearch from "@/molecules/AssignmentSearch";
import BreadCrum from "@/molecules/BreadCrum";
import ButtonWithoutFillColor from "@/atoms/ButtonWithoutFillColor";
import MobileStatus from "@/molecules/MobileStatus";
import TrainerFilterBy from "@/molecules/TrainerFilterBy";
import { truncate } from "@/helpers/truncate";
import {
  getSpecificAssignment,
  deleteAssignment,
} from "../../../../services/apiCalls/assignment";

interface FileDetails {
  file_url?: string;
  name?: string;
  size?: string | number;
  size_display?: string;
  type?: string;
  origin?: string;
  extension?: string;
  uploaded_at?: string;
  file_name?: string;
  file_extension?: string;
  file_size?: number;
  mime_type?: string;
}

interface AssignmentDetailsData {
  id?: number;
  course?: string;
  course_id?: number;
  status?: string;
  title?: string;
  description?: string;
  deadline_date?: string;
  upload_file?: FileDetails;
  submission_count?: number;
  total_assignments_for_course?: number;
  submission_status_name?: string;
  is_overdue?: boolean;
  created_at?: string;
  tenant?: number;
}

interface SubmissionData {
  id: number;
  submission_status_name: string;
  file: string | null;
  url_text: string | null;
  submitted_date: string;
  submitted: string;
  is_deleted: boolean;
  assignment: number;
  learner: number;
  Submission_status: number;
  learner_name: string;
  first_submitted_date: string;
  updated_date: string;
  file_extension: string | null;
  file_name: string | null;
}

interface SubmissionGroup {
  submissions: SubmissionData[];
  total_count: number;
}

interface ApiResponse {
  assignment: AssignmentDetailsData;
  submissions: {
    [key: string]: SubmissionGroup;
  };
  total_submissions: number;
}

export default function SpecificAssignment(): JSX.Element {
  const router = useRouter();
  const [assignment, setAssignment] = useState<AssignmentDetailsData | null>(
    null
  );
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [activeStatus, setActiveStatus] = useState<
    "pending" | "feedback" | "approved"
  >("pending");
  const [showFilterModal, setShowFilterModal] = useState(false);
  // const [deadlineFilter, setDeadlineFilter] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [fileTypeFilter, setFileTypeFilter] = useState<string>("all");
  const { isMobile } = useScreenSize();

  // Submission arrays from API response
  const [pendingSubmissions, setPendingSubmissions] = useState<
    SubmissionData[]
  >([]);
  const [feedbackSubmissions, setFeedbackSubmissions] = useState<
    SubmissionData[]
  >([]);
  const [approvedSubmissions, setApprovedSubmissions] = useState<
    SubmissionData[]
  >([]);

  // This will be populated from the API response
  // No need for separate useEffect since submissions come with assignment data

  const filterSubmissionsByFileType = useCallback(
    (submissions: SubmissionData[]) => {
      // If no filter is selected or 'All' is selected, return all submissions
      if (!fileTypeFilter || fileTypeFilter.toLowerCase() === "all")
        return submissions;

      const filterValue = fileTypeFilter.toLowerCase();

      return submissions.filter((submission) => {
        // Get the file extension from either file_extension or file URL
        const fileExt =
          submission.file_extension?.toLowerCase() ||
          (submission.file
            ? submission.file.split(".").pop()?.toLowerCase()
            : "");

        // If we couldn't determine the file extension, include it in the results
        if (!fileExt) return true;

        // Special handling for different file types
        switch (filterValue) {
          case "pdf":
            return fileExt === "pdf";
          case "doc":
            return ["doc", "docx"].includes(fileExt);
          case "xls":
            return ["xls", "xlsx", "csv"].includes(fileExt);
          case "ppt":
            return ["ppt", "pptx"].includes(fileExt);
          case "jpg":
            return ["jpg", "jpeg", "png", "webp", "gif", "svg"].includes(
              fileExt
            );
          case "url":
            // For URL submissions, check if there's a URL text or if the file is a text file
            return !!submission.url_text || fileExt === "txt";
          default:
            return fileExt === filterValue;
        }
      });
    },
    [fileTypeFilter]
  );

  const filterSubmissionsBySearch = useCallback(
    (submissions: SubmissionData[]) => {
      if (!searchQuery.trim()) return submissions;

      const query = searchQuery.toLowerCase();
      return submissions.filter((submission) => {
        // Search in learner name
        if (submission.learner_name?.toLowerCase().includes(query)) {
          return true;
        }

        // Search in file name
        if (submission.file_name?.toLowerCase().includes(query)) {
          return true;
        }

        // Search in file URL text if available
        if (submission.url_text?.toLowerCase().includes(query)) {
          return true;
        }

        return false;
      });
    },
    [searchQuery]
  );

  const renderSubmissionContent = useCallback(() => {
    // First filter by file type
    let filteredPending = filterSubmissionsByFileType(pendingSubmissions);
    let filteredFeedback = filterSubmissionsByFileType(feedbackSubmissions);
    let filteredApproved = filterSubmissionsByFileType(approvedSubmissions);

    // Then filter by search query
    filteredPending = filterSubmissionsBySearch(filteredPending);
    filteredFeedback = filterSubmissionsBySearch(filteredFeedback);
    filteredApproved = filterSubmissionsBySearch(filteredApproved);

    if (activeStatus === "pending") {
      return filteredPending.length > 0 ? (
        <SubmissionPendingReview submissions={filteredPending} />
      ) : (
        <NoSubmissionForAssignment />
      );
    }
    if (activeStatus === "feedback") {
      return filteredFeedback.length > 0 ? (
        <SubmissionFeedbackProvided submissions={filteredFeedback} />
      ) : (
        <NoSubmissionForAssignment />
      );
    }
    if (activeStatus === "approved") {
      return filteredApproved.length > 0 ? (
        <SubmissionApproved submissions={filteredApproved} />
      ) : (
        <NoSubmissionForAssignment />
      );
    }
    return null;
  }, [
    activeStatus,
    pendingSubmissions,
    feedbackSubmissions,
    approvedSubmissions,
    filterSubmissionsByFileType,
    filterSubmissionsBySearch,
  ]);

  useEffect(() => {
    const fetchAssignmentDetails = async () => {
      const { id } = router.query;
      const token = sessionStorage.getItem("token") || "";
      const assignmentId = Number(id);

      if (!token || !id || Number.isNaN(assignmentId)) {
        setError("Authentication required or invalid assignment ID");
        setLoading(false);
        return;
      }

      try {
        const response = await getSpecificAssignment(assignmentId, token);
        // Handle the actual API response structure
        const apiData: ApiResponse = response?.data || response;

        if (apiData && apiData.assignment) {
          const assignmentData = apiData.assignment;
          setAssignment(assignmentData);

          // Handle submissions data
          const submissions = apiData.submissions || {};
          // Submissions data processed

          // Map submissions to state based on status - extract from nested structure
          setPendingSubmissions(
            submissions["Pending review"]?.submissions || []
          );
          setFeedbackSubmissions(
            submissions["Feedback provided"]?.submissions || []
          );
          setApprovedSubmissions(submissions.Approved?.submissions || []);

          // Store all submissions data in sessionStorage for specific submission page
          const allSubmissions = {
            pending: submissions["Pending review"]?.submissions || [],
            feedback: submissions["Feedback provided"]?.submissions || [],
            approved: submissions.Approved?.submissions || [],
            assignment: assignmentData,
          };
          sessionStorage.setItem(
            "allSubmissionsData",
            JSON.stringify(allSubmissions)
          );
        } else {
          setError("Assignment not found");
        }
      } catch (err) {
        setError("Failed to load assignment details");
      } finally {
        setLoading(false);
      }
    };

    // Only fetch when router is ready and has the id
    if (router.isReady) {
      fetchAssignmentDetails();
    }
  }, [router.isReady, router.query, router]);

  const handleDeleteConfirmed = async () => {
    try {
      const { id } = router.query;
      const token = sessionStorage.getItem("token") || "";
      const assignmentId = Number(id);

      if (token && !Number.isNaN(assignmentId)) {
        await deleteAssignment(assignmentId, token);
        setShowDeleteModal(false);
        setShowSuccessModal(true);
      } else {
        throw new Error("Authentication required or invalid assignment ID");
      }
    } catch (err) {
      setShowDeleteModal(false);
      // Optionally show an error message to the user
      setError("Failed to delete assignment. Please try again.");
    }
  };

  useEffect(() => {
    if (showSuccessModal) {
      const timer = setTimeout(() => {
        setShowSuccessModal(false);
        router.push("/assignment/trainer/assignment-overview");
      }, 1020);

      return () => clearTimeout(timer);
    }
  }, [showSuccessModal, router]);

  if (loading) {
    return <div>Loading assignment details...</div>;
  }

  if (error) {
    return <div>{error}</div>;
  }

  if (!assignment) {
    return <div>No assignment data available</div>;
  }

  return (
    <NewTrainerLayout>
      <BreadCrum
        items={[
          {
            label: isMobile ? "Assignment" : "Assignment Overview",
            href: "/assignment/trainer/assignment-overview",
          },
          {
            label: isMobile
              ? truncate(assignment.title || "Assignment Details", 15)
              : assignment.title || "Assignment Details",
          },
        ]}
      />

      <div
        data-cy="assignment-detail-page"
        className="overflow-y-auto max-h-[calc(100vh-11rem)] sm:max-h-[calc(100vh-8rem)]"
      >
        <div className="sm:m-2">
          <div className="relative sm:items-center sm:justify-between text-left text-[20px] text-[#3c3c3c] m-4">
            <AssignmentPageTitle
              title={
                isMobile
                  ? assignment.title || "Assignment Details"
                  : assignment.title || "Assignment Details"
              }
              className="relative text-2xl w-full sm:w-auto block sm:inline sm:px-0 break-words max-w-full"
            />

            {assignment &&
            assignment.title &&
            assignment.course &&
            assignment.description ? (
              <AssignmentDetail
                onDeleteClick={() => setShowDeleteModal(true)}
                assignment={{
                  id: assignment.id || 0,
                  course: assignment.course,
                  status: assignment.status || "",
                  title: assignment.title,
                  description: assignment.description,
                  deadline_date: assignment.deadline_date || "",
                  upload_file:
                    assignment.upload_file && assignment.upload_file.file_url
                      ? {
                          url: assignment.upload_file.file_url,
                          file_name: assignment.upload_file.file_name || "",
                          file_extension:
                            assignment.upload_file.file_extension || "",
                          file_size: assignment.upload_file.file_size || 0,
                          size_display:
                            assignment.upload_file.size_display || "",
                          mime_type:
                            assignment.upload_file.file_extension || "",
                          uploaded_at: assignment.upload_file.uploaded_at || "",
                          // Legacy properties for backward compatibility
                          name: assignment.upload_file.file_name || "",
                          size: assignment.upload_file.file_size || 0,
                          type: assignment.upload_file.file_extension || "",
                        }
                      : undefined,
                }}
              />
            ) : null}

            <div className="w-full mt-4 self-stretch bg-white rounded-lg shadow-[0px_1px_2px_-1px_rgba(0,0,0,0.10)] inline-flex flex-col justify-start items-start">
              <div className="w-full px-4 py-2">
                <AssignmentSearch
                  value={searchQuery}
                  onChange={setSearchQuery}
                />
              </div>
              <div className="self-stretch h-0 outline outline-1 outline-offset-[-0.50px] outline-gray-300/50" />
              <div className="self-stretch bg-white flex flex-row mr-4 justify-start items-center py-2 sm:py-0">
                {/* Show only on desktop */}
                {!isMobile && (
                  <AssignmentSubmissionStatus
                    activeStatus={activeStatus}
                    setActiveStatus={setActiveStatus}
                    pendingCount={pendingSubmissions.length}
                    feedbackCount={feedbackSubmissions.length}
                    approvedCount={approvedSubmissions.length}
                  />
                )}

                {/* Show only on mobile */}
                {isMobile && (
                  <ButtonWithoutFillColor
                    label=""
                    imageWidth={20}
                    imageHeight={20}
                    imageAlt="icon"
                    imageSrc="/icons/blueFilter.svg"
                    onClick={() => {
                      // Filter button clicked
                      setShowFilterModal(true);
                    }}
                    className="p-2 bg-indigo-50 ml-4 rounded outline outline-1 outline-offset-[-1px] outline-indigo-600 inline-flex justify-center items-center gap-1"
                  />
                )}

                <div className="ml-auto">
                  {!isMobile && (
                    <FileTypeSort
                      active={fileTypeFilter}
                      onFileTypeChange={setFileTypeFilter}
                    />
                  )}

                  {isMobile && (
                    <MobileStatus
                      activeStatus={activeStatus}
                      setActiveStatus={setActiveStatus}
                    />
                  )}
                </div>
              </div>

              <div className="self-stretch h-0 outline outline-1 outline-offset-[-0.50px] outline-gray-300/50" />

              {renderSubmissionContent()}
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Filter Modal */}
      {isMobile && showFilterModal && (
        <div className="fixed inset-0 bg-black/30 backdrop-blur-sm z-50 flex items-center justify-center">
          <div className="bg-white rounded-t-2xl w-full mt-auto overflow-y-auto max-h-[90vh]">
            <TrainerFilterBy
              onClose={() => setShowFilterModal(false)}
              onFileTypeChange={(fileType) => {
                setFileTypeFilter(fileType);
              }}
              activeFileType={fileTypeFilter}
            />
          </div>
        </div>
      )}

      {showDeleteModal && (
        <div className="fixed inset-0 bg-black bg-opacity-40 z-50 flex items-center justify-center">
          <PreDeleteModal
            onClose={() => setShowDeleteModal(false)}
            onDeleteConfirmed={handleDeleteConfirmed}
          />
        </div>
      )}

      {showSuccessModal && (
        <SuccessModal
          icon={<TickIcon />}
          message="Assignment Deleted Successfully"
          onClose={() => {
            setShowSuccessModal(false);
            router.push("/assignment/trainer/assignment-overview");
          }}
        />
      )}
    </NewTrainerLayout>
  );
}
