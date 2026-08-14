import { useState, useEffect } from "react";
import { getLearnerAssignmentDetail } from "src/services/apiCalls/assignment";

/**
 * Custom hook to manage the assignment upload workflow with modals
 * This centralizes the state management and logic for the upload process
 */
export default function useAssignmentUploadWorkflow() {
  // State for tracking selected assignment and various modal states
  const [selectedAssignment, setSelectedAssignment] = useState<string | null>(
    null
  );
  const [selectedAssignmentId, setSelectedAssignmentId] = useState<
    number | null
  >(null);
  const [assignmentDetails, setAssignmentDetails] = useState<any>(null);
  const [showUploadModal, setShowUploadModal] = useState(false);
  const [showFileUploadModal, setShowFileUploadModal] = useState(false);
  const [showUploadingModal, setShowUploadingModal] = useState(false);
  const [showSavingModal, setShowSavingModal] = useState(false);
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [showUrlSelectedModal, setShowUrlSelectedModal] = useState(false);
  const [submittedUrl, setSubmittedUrl] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [uploadComplete, setUploadComplete] = useState(false);

  // Effect to fetch assignment details when an assignment ID is selected
  useEffect(() => {
    const fetchAssignmentDetails = async () => {
      if (selectedAssignmentId) {
        setLoading(true);
        setError(null);
        try {
          // Get token from sessionStorage where it's stored in the app
          const token = sessionStorage.getItem("token");
          if (!token) {
            throw new Error(
              "Authentication token not found token should be gotten from session"
            );
          }

          const details = await getLearnerAssignmentDetail(
            selectedAssignmentId,
            token
          );
          // Assignment details received
          setAssignmentDetails(details);
        } catch (err: any) {
          setError(err.message || "Failed to fetch assignment details");
          // Error fetching assignment details
        } finally {
          setLoading(false);
        }
      }
    };

    fetchAssignmentDetails();
  }, [selectedAssignmentId]);

  // Handler for when an assignment is clicked
  const handleAssignmentClick = (
    assignmentId: number,
    assignmentLabel: string
  ) => {
    setSelectedAssignment(assignmentLabel);
    setSelectedAssignmentId(assignmentId);
    // Close all modals when an assignment is selected
    setShowUploadModal(false);
    setShowFileUploadModal(false);
    setShowUploadingModal(false);
    setShowSavingModal(false);
    setShowSuccessModal(false);
  };

  // Handler for closing assignment details
  const handleCloseDetails = () => {
    setSelectedAssignment(null);
  };

  // Handler for when the upload button is clicked
  const handleUploadClick = () => {
    setShowUploadModal(true);
    setSelectedAssignment(null);
  };

  // Handler for closing the upload modal
  const handleCloseUpload = () => {
    setShowUploadModal(false);
    setShowUrlSelectedModal(false);
    setSubmittedUrl(null);
  };

  // Handler for back button - returns to upload modal
  const handleBackToUpload = () => {
    setShowUrlSelectedModal(false);
    setShowUploadModal(true);
    // Keep submittedUrl so it shows in the input field
  };

  // Handler for when the file upload button is clicked
  const handleFileUploadClick = () => {
    setShowFileUploadModal(true);
    setShowUploadModal(false);
  };

  // Handler for closing the file upload modal
  const handleCloseFileUpload = () => {
    setShowFileUploadModal(false);
  };

  // Handler for back button from file upload - returns to upload modal
  const handleBackToUploadFromFile = () => {
    setShowFileUploadModal(false);
    setShowUploadModal(true);
  };

  // Handler for submitting the file upload
  const handleFileUploadSubmit = () => {
    setUploadComplete(false);
    setShowUploadingModal(true);
    setShowFileUploadModal(false);
  };

  // Handler for URL submission
  const handleUrlSubmit = (url: string) => {
    // handleUrlSubmit called with url

    // First, close the upload modal
    setShowUploadModal(false);

    // Then set the URL and show the URL selected modal
    // Using a single setTimeout to batch these state updates
    setTimeout(() => {
      setSubmittedUrl(url);
      setShowUrlSelectedModal(true);
    }, 50); // Using a slightly longer timeout to ensure state updates are processed

    // The actual upload process will be triggered by the Upload button in UrlSelected component
  };

  // Handler for when the upload button is clicked in the UrlSelected component
  const handleUrlUploadClick = () => {
    setShowUrlSelectedModal(false);
    setUploadComplete(false);
    setShowUploadingModal(true);
  };

  // Triggered by Uploading modal when progress hits 100%
  const handleUploadProgressComplete = () => {
    setShowUploadingModal(false);
    setShowSavingModal(true);

    // Simulate saving completion after 1.5 seconds
    setTimeout(() => {
      setShowSavingModal(false);
      setShowSuccessModal(true);

      // Close success modal after 3 seconds
      setTimeout(() => {
        setShowSuccessModal(false);
        setSubmittedUrl(null);
        // Notify pages to refresh lightweight data without full reload
        if (typeof window !== "undefined") {
          window.dispatchEvent(new CustomEvent("assignment-upload-success"));
        }
      }, 3000);
    }, 1500);
  };

  // Called after backend confirms upload/submit completed successfully
  const handleUploadBackendComplete = () => {
    setUploadComplete(true);
  };

  // Return all state and handlers for use in components
  return {
    // State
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
    uploadComplete,
    // Handlers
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
  };
}
