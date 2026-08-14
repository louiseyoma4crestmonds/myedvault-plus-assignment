import React, { useState, useEffect, useCallback } from "react";
import AssignmentPageTitle from "@/atoms/AssignmentPageTitle";
import AppLayout from "src/Candidate/layouts/Course-library/AppLayout";
import MainLayout from "@/layouts/NewTrainerLayout";
import AssignmentSearch from "@/molecules/AssignmentSearch";
import Sort from "@/molecules/Sort";
import LearnersBreadCrunIcon from "@/atoms/LearnersBreadCrunIcon";
import LearnerAssignmentDetails from "@/organisms/LearnerAssignmentDetails";
import AssignmentUploadModals from "@/organisms/AssignmentUploadModals";
import useAssignmentUploadWorkflow from "@/hooks/useAssignmentUploadWorkflow";
import NotStartedAssignment from "@/organisms/NotStartedAssignment";
import StatusFilterChips from "@/organisms/StatusFilterChips";
import FeedbackProvidedAssignment from "@/organisms/FeedbackProvidedAssignment";
import PendingAssignments from "@/organisms/PendingAssignments";
import ApprovedAssignment from "@/organisms/ApprovedAssignment";
import { useScreenSize } from "@/hooks/screenSize";
import LearnerDropDown from "@/atoms/LearnerDropDown";
import LearnerFilterBy from "@/molecules/LearnerFilterBy";
import { LoginProps } from "@/services/dataTypeDefinition.type";

export default function Assignments(props: LoginProps): JSX.Element {
  const { userData } = props;
  const [selectedStatus, setSelectedStatus] = useState("not-started");
  const [searchValue, setSearchValue] = useState("");
  const [activeStatus, setActiveStatus] = useState("All");
  const [refreshKey, setRefreshKey] = useState(0);
  const [showFilterDropdown, setShowFilterDropdown] = useState(false);

  const handleSearchChange = (value: string) => {
    setSearchValue(value);
  };

  const { isMobile } = useScreenSize();

  const handleStatusChange = (status: string) => {
    setActiveStatus(status);
    setRefreshKey((prev) => prev + 1);
  };

  const handleDropdownClick = () => {
    setShowFilterDropdown((prev) => !prev);
  };

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const dropdown = document.querySelector(".filter-dropdown");
      const dropdownTrigger = document.querySelector(".dropdown-trigger");

      if (
        dropdown &&
        !dropdown.contains(event.target as Node) &&
        dropdownTrigger &&
        !dropdownTrigger.contains(event.target as Node)
      ) {
        setShowFilterDropdown(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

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
    uploadComplete,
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
  } = useAssignmentUploadWorkflow();

  useEffect(() => {
    const handler = () => {
      setRefreshKey((prev) => prev + 1);
      // Reset to show pending submissions after a successful upload
      setSelectedStatus("pending-review");
      // Force a re-render of the StatusFilterChips component
      setRefreshKey((prev) => prev + 1);
    };

    window.addEventListener(
      "assignment-upload-success",
      handler as EventListener
    );
    return () => {
      window.removeEventListener(
        "assignment-upload-success",
        handler as EventListener
      );
    };
  }, []);

  return (
    <AppLayout pageTitle="Assignments" userData={userData} title="Assignments">
      <div
        className={`overflow-y-auto max-h-[calc(100vh-8rem)] sm:max-h-[calc(100vh-5rem)] ${showFilterDropdown ? "blur-sm" : ""}`}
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

            <div className="w-full self-stretch py-8 bg-white rounded-xl inline-flex flex-col justify-start items-start mt-4 gap-2.5">
              <div className="self-stretch flex flex-col justify-start items-start gap-6">
                <div className="w-full px-4 relative flex flex-col items-start justify-start text-left text-sm text-[#979797]">
                  <AssignmentSearch
                    value={searchValue}
                    onChange={handleSearchChange}
                  />
                </div>

                <div className="self-stretch px-4 py-2 border-t border-b border-zinc-100 inline-flex justify-between items-center flex-wrap content-center">
                  <StatusFilterChips
                    key={`status-filter-${refreshKey}`}
                    onChipClick={useCallback(
                      (chipId: string) => setSelectedStatus(chipId),
                      [setSelectedStatus]
                    )}
                    selectedStatus={selectedStatus}
                  />
                  {!isMobile && (
                    <Sort
                      active={activeStatus}
                      onStatusChange={handleStatusChange}
                    />
                  )}

                  {isMobile && (
                    <div
                      className="dropdown-trigger"
                      onClick={handleDropdownClick}
                      onKeyDown={(event) => {
                        if (event.key === "Enter" || event.key === " ") {
                          event.preventDefault();
                          handleDropdownClick();
                        }
                      }}
                      role="button"
                      tabIndex={0}
                    >
                      <LearnerDropDown />
                    </div>
                  )}
                </div>

                {selectedStatus === "not-started" && (
                  <NotStartedAssignment
                    key={refreshKey}
                    onItemClick={handleAssignmentClick}
                    showCourseColumn
                    searchValue={searchValue}
                    activeStatus={activeStatus}
                  />
                )}
                {selectedStatus === "pending-review" && (
                  <PendingAssignments
                    key={refreshKey}
                    onItemClick={handleAssignmentClick}
                    showCourseColumn
                    searchValue={searchValue}
                    activeStatus={activeStatus}
                  />
                )}
                {selectedStatus === "feedback-provided" && (
                  <FeedbackProvidedAssignment
                    key={refreshKey}
                    onItemClick={handleAssignmentClick}
                    showCourseColumn
                    searchValue={searchValue}
                    activeStatus={activeStatus}
                  />
                )}
                {selectedStatus === "approved" && (
                  <ApprovedAssignment
                    key={refreshKey}
                    onItemClick={handleAssignmentClick}
                    showCourseColumn
                    searchValue={searchValue}
                    activeStatus={activeStatus}
                  />
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Filter Dropdown Modal */}
      {showFilterDropdown && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black bg-opacity-30 backdrop-blur-sm">
          <div className="filter-dropdown bg-white rounded-lg shadow-xl p-4 max-w-sm w-full">
            <LearnerFilterBy
              onClose={() => setShowFilterDropdown(false)}
              onStatusChange={handleStatusChange}
              activeStatus={activeStatus}
            />
          </div>
        </div>
      )}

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
