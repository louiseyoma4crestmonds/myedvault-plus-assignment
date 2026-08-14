import AssignmentColumnHeading from "@/atoms/AssignmentColumnHeading";
import AssignmentItem from "@/atoms/AssignmentItem/AssignmentItem";
import styles from "./FileType.module.css";
import { getFileIcon } from "../../helpers/fileIconUtils";
import { FileTypeData } from "./FileType.types";

interface Props {
  submissions: FileTypeData[];
}

export default function FileType({ submissions }: Props): JSX.Element {
  const getFileExtension = (submission: FileTypeData): string => {
    // Handle new API response structure first
    if ("submission_details" in submission && submission.submission_details) {
      const { submission_type: submissionType, file_extension: fileExtension } =
        submission.submission_details;

      if (submissionType === "file" && fileExtension) {
        return fileExtension.toUpperCase();
      }
      if (submissionType === "url") {
        return "URL";
      }
    }

    // Fallback to old structure
    if ("file_extension" in submission && submission.file_extension) {
      return (submission.file_extension as string).toUpperCase();
    }

    if ("url_text" in submission && submission.url_text) {
      return "URL";
    }

    return "UNKNOWN";
  };

  const getFileName = (submission: FileTypeData): string => {
    // Handle new API response structure first
    if ("submission_details" in submission && submission.submission_details) {
      const {
        submission_type: submissionType,
        file_name: fileName,
        url_text: urlText,
      } = submission.submission_details;

      if (submissionType === "file" && fileName) {
        return fileName;
      }
      if (submissionType === "url" && urlText) {
        return urlText;
      }
    }

    // Fallback to old structure
    if ("file_name" in submission && submission.file_name) {
      return submission.file_name;
    }

    if ("url_text" in submission && submission.url_text) {
      return submission.url_text;
    }

    return "Unknown";
  };

  const getFileType = (submission: FileTypeData): string => {
    // Handle new API response structure
    if ("submission_details" in submission && submission.submission_details) {
      const { submission_type: submissionType, file_extension: fileExtension } =
        submission.submission_details;

      if (submissionType === "url") {
        return "url";
      }

      // For file submissions, return the actual extension for proper icon mapping
      if (submissionType === "file" && fileExtension) {
        return fileExtension.toLowerCase();
      }
    }

    // Fallback to old structure
    if ("file_extension" in submission && submission.file_extension) {
      return submission.file_extension.toLowerCase();
    }

    if ("url_text" in submission && submission.url_text) {
      return "url";
    }

    return "txt";
  };

  return (
    <div className={styles.style1}>
      <AssignmentColumnHeading
        title="File Type"
        iconSrc="/icons/caret-sort.svg"
      />
      {submissions.map((submission) => {
        const fileExtension = getFileExtension(submission);
        const fileName = getFileName(submission);
        const fileType = getFileType(submission);

        return (
          <AssignmentItem
            hoverable={false}
            dataCy="assignment-item"
            key={submission.id}
            href="#"
            label={fileExtension}
            iconSrc={getFileIcon(fileType, fileName)}
          />
        );
      })}
    </div>
  );
}
