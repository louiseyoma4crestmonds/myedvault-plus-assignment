import { useState, useEffect } from "react";
import { useRouter } from "next/router";

import LoadingSpinner from "@/components/LoadingSpinner/LoadingSpinner";

import AssignmentPageTitle from "@/atoms/AssignmentPageTitle";
import LearnersBreadCrunIcon from "@/atoms/LearnersBreadCrunIcon";
import ComponentTitle from "@/atoms/ComponentTitle";
import AssignmentSearch from "@/molecules/AssignmentSearch";
import AppLayout from "src/Candidate/layouts/Course-library/AppLayout/AppLayout";
import LearnerAssignmentDetails from "@/organisms/LearnerAssignmentDetails";
import AssignmentUploadModals from "@/organisms/AssignmentUploadModals";
import CourseAssignmentList from "@/organisms/CourseAssignmentList";
import useAssignmentUploadWorkflow from "@/hooks/useAssignmentUploadWorkflow";
import { LoginProps } from "@/services/dataTypeDefinition.type";


import { getAssignmentsByCourse } from "../../../../services/apiCalls/assignment";

export default function SpecificCourseAssignment(props: LoginProps): JSX.Element {
  const { userData } = props;
  const [searchTerm, setSearchTerm] = useState("");
  const [courseTitle, setCourseTitle] = useState("Course Assignments");
  const [assignments, setAssignments] = useState([]);
  // Filtered assignments for search
  const filteredAssignments = searchTerm.trim()
    ? assignments.filter((a: any) =>
        a.title?.toLowerCase().includes(searchTerm.toLowerCase())
      )
    : assignments;
  const [isLoading, setIsLoading] = useState(true);
  const [fetchError, setFetchError] = useState<string | null>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(10);
  const router = useRouter();
  const { id: courseId } = router.query;

  // Assignment upload workflow hook
  const {
    selectedAssignment,
    selectedAssignmentId,
    assignmentDetails,
    loading,
    error,
    showUploadModal,
    showFileUploadModal,
    showUploadingModal,
    showSavingModal,
    showSuccessModal,
    showUrlSelectedModal,
    submittedUrl,
    handleAssignmentClick,
    handleCloseDetails,
    handleUploadClick,
    handleCloseUpload,
    handleBackToUpload,
    handleFileUploadClick,
    handleCloseFileUpload,
    handleBackToUploadFromFile,
    handleFileUploadSubmit,
    handleUrlSubmit,
    handleUrlUploadClick,
    handleUploadProgressComplete,
    handleUploadBackendComplete,
    uploadComplete,
  } = useAssignmentUploadWorkflow();

  // Fetch assignments on component mount
  useEffect(() => {
    if (!router.isReady) return;

    const fetchAssignments = async () => {
      setIsLoading(true);
      setFetchError(null);

      try {
        const token =
          localStorage.getItem("token") || sessionStorage.getItem("token");
        if (!token) {
          setFetchError("Authentication error. Please login again.");
          setIsLoading(false);
          return;
        }

        if (!courseId || Array.isArray(courseId)) {
          setFetchError("Invalid course ID.");
          setIsLoading(false);
          return;
        }

        const numericCourseId = parseInt(courseId, 10);
        if (Number.isNaN(numericCourseId)) {
          setFetchError("Invalid course ID.");
          setIsLoading(false);
          return;
        }

        const response = await getAssignmentsByCourse(numericCourseId, token);
        if (!response?.assignments || !Array.isArray(response.assignments)) {
          setFetchError("Failed to load assignments");
          setIsLoading(false);
          return;
        }

        setAssignments(response.assignments);
        if (response.course_title) {
          setCourseTitle(response.course_title);
        }
        setIsLoading(false);
      } catch (err) {
        setFetchError("An error occurred while loading assignments");
        setIsLoading(false);
      }
    };

    fetchAssignments();
    const refreshHandler = () => fetchAssignments();
    window.addEventListener(
      "assignment-upload-success",
      refreshHandler as EventListener
    );
    return () =>
      window.removeEventListener(
        "assignment-upload-success",
        refreshHandler as EventListener
      );
  }, [router.isReady, courseId]);

  if (!router.isReady || isLoading) {
    return (
      <AppLayout pageTitle="Assignments" userData={userData} title="Assignments">
        <div className="flex items-center justify-center min-h-[70vh]">
          <LoadingSpinner />
        </div>
      </AppLayout>
    );
  }

  if (fetchError) {
    return (
      <AppLayout pageTitle="Assignments" userData={userData} title="Assignments">
        <div className="flex justify-center items-center h-full text-red-500">
          {fetchError}
        </div>
      </AppLayout>
    );
  }

  return (
    <AppLayout pageTitle="Assignments" userData={userData} title="Assignments">
      <div className="overflow-y-auto max-h-[calc(100vh-11rem)] sm:max-h-[calc(100vh-5rem)]">
        <div className="sm:m-2">
          <div className="relative sm:items-center sm:justify-between text-left text-[20px] text-[#3c3c3c] m-4">
            <div className="self-stretch inline-flex justify-start items-center gap-2 mb-4">
              <LearnersBreadCrunIcon href="/assignment/learner/course-list" />
              <AssignmentPageTitle
                className="font-bold text-4xl"
                title={courseTitle}
              />
            </div>

            <div className="w-full self-stretch px-4 py-4 sm:px-8 sm:py-8 bg-white rounded-xl inline-flex flex-col justify-start items-start mt-4 gap-2.5">
              {/* Mobile-only search bar */}
              <div className="block sm:hidden w-full mb-4">
                <AssignmentSearch value={searchTerm} onChange={setSearchTerm} />
              </div>
              <div className="self-stretch flex flex-col justify-start items-start gap-6">
                <div className="self-stretch justify-between items-center border-b border-neutral-200 pb-4">
                  <ComponentTitle title="All Assignments" />

                  <div className="justify-start text-neutral-600 text-sm sm:text-base font-normal leading-normal mt-1">
                    These are the list of assignment under this course.
                  </div>
                </div>

                {!isLoading && !fetchError && (
                  <CourseAssignmentList
                    onItemClick={handleAssignmentClick}
                    customAssignments={filteredAssignments}
                    currentPage={currentPage}
                    itemsPerPage={itemsPerPage}
                    onPageChange={(page) => setCurrentPage(page)}
                    onItemsPerPageChange={(count) => setItemsPerPage(count)}
                  />
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Assignment Details Modal */}
      {selectedAssignment && (
        <div className="fixed inset-0 z-[40] flex items-center justify-center p-4 bg-black bg-opacity-50 backdrop-blur-sm">
          <div className="relative">
            <LearnerAssignmentDetails
              onUploadClick={handleUploadClick}
              assignmentDetails={assignmentDetails}
              loading={loading}
              error={error}
              onClose={handleCloseDetails}
            />
          </div>
        </div>
      )}

      {/* Assignment Upload Modals */}
      <AssignmentUploadModals
        showUploadModal={showUploadModal}
        showFileUploadModal={showFileUploadModal}
        showUploadingModal={showUploadingModal}
        showSavingModal={showSavingModal}
        showSuccessModal={showSuccessModal}
        assignmentId={selectedAssignmentId}
        showUrlSelectedModal={showUrlSelectedModal}
        submittedUrl={submittedUrl}
        uploadComplete={uploadComplete}
        onCloseUpload={handleCloseUpload}
        onBackToUpload={handleBackToUpload}
        onFileUploadClick={handleFileUploadClick}
        onCloseFileUpload={handleCloseFileUpload}
        onBackToUploadFromFile={handleBackToUploadFromFile}
        onFileUploadSubmit={handleFileUploadSubmit}
        onCloseSuccessModal={() => {
          if (typeof window !== "undefined") {
            window.location.reload();
          }
        }}
        onUrlSubmit={handleUrlSubmit}
        onUrlUploadClick={handleUrlUploadClick}
        onUploadProgressComplete={handleUploadProgressComplete}
        onUploadBackendComplete={handleUploadBackendComplete}
      />
    </AppLayout>
  );
}
