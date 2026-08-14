import { useState } from "react";

import { useScreenSize } from "@/hooks/screenSize";
import AssignmentSubmissionView from "@/molecules/AssignmentSubmissionView";
import AssignmentCountPagination from "@/molecules/AssignmentCountPagination";
import FileType from "@/molecules/FileType";
import { FileTypeData } from "@/molecules/FileType/FileType.types";
import LastUpdated from "@/molecules/LastUpdated";
import SubmittedDate from "@/molecules/SubmittedDate";
import SubmittedLearnersName from "@/molecules/SubmittedLearnersName";

import { Props } from "./SubmissionFeedbackProvided.types";
import styles from "./SubmissionFeedbackProvided.module.css";

// Helper function to map SubmissionData to FileTypeData
const mapToFileTypeData = (submission: any): FileTypeData => {
  // If submission already has the required FileTypeData structure, return as is
  if (submission.submission_details) {
    return submission as FileTypeData;
  }

  // Check if this is a URL submission
  const isUrlSubmission =
    submission.url_text ||
    submission.submission_type === "url" ||
    (submission.upload_file && submission.upload_file.url_text);

  // Get the URL from the most likely source
  const url =
    submission.url_text ||
    submission.url ||
    (submission.upload_file && submission.upload_file.url_text);

  // Map the data to the expected format
  return {
    ...submission,
    submission_details: {
      submission_type: isUrlSubmission ? "url" : "file",
      file: !isUrlSubmission
        ? {
            name: submission.file_name || "file",
            type:
              submission.mime_type ||
              submission.file_extension ||
              "application/octet-stream",
            url: submission.file || submission.url,
          }
        : undefined,
      url: isUrlSubmission ? url : undefined,
      submitted_text: submission.submitted_text,
    },
    file_extension: isUrlSubmission
      ? "URL"
      : submission.file_extension || "file",
    file_name: submission.file_name,
    url_text: submission.url_text || url,
  };
};

export default function SubmissionFeedbackProvided({
  submissions,
}: Props): JSX.Element {
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(10);

  // Pagination calculations
  const totalItems = submissions.length;
  const totalPages = Math.ceil(totalItems / itemsPerPage);
  const currentSubmissions = submissions.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
  };

  const handleItemsPerPageChange = (newItemsPerPage: number) => {
    setItemsPerPage(newItemsPerPage);
    setCurrentPage(1); // Reset to first page when changing items per page
  };

  const { isMobile } = useScreenSize();

  return (
    <div className={styles.style1}>
      <div className="w-full relative flex flex-row items-start justify-start text-left text-sm text-[#111928]">
        <SubmittedLearnersName submissions={currentSubmissions} />
        {!isMobile && (
          <FileType submissions={currentSubmissions.map(mapToFileTypeData)} />
        )}
        <SubmittedDate submissions={currentSubmissions} />
        {!isMobile && <LastUpdated submissions={currentSubmissions} />}
        {!isMobile && (
          <AssignmentSubmissionView submissions={currentSubmissions} />
        )}
      </div>

      {totalItems > 0 && (
        <AssignmentCountPagination
          count={totalItems}
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={handlePageChange}
          itemsPerPage={itemsPerPage}
          onItemsPerPageChange={handleItemsPerPageChange}
          label="Submissions"
        />
      )}
    </div>
  );
}
