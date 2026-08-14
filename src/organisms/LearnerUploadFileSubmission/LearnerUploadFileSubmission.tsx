import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import ButtonWithoutFillColor from "@/atoms/ButtonWithoutFillColor";
import FileDetail from "@/molecules/FileDetail";
import { formatFileSize } from "@/helpers/formatFileSize";
import { submitAssignment } from "../../services/apiCalls/assignment";
import { LearnerUploadFileSubmissionProps } from "./LearnerUploadFileSubmission.types";
import styles from "./LearnerUploadFileSubmission.module.css";

export default function LearnerUploadFileSubmission({
  onBackClick,
  onSubmitClick,
  assignmentId = null,
  onUploadBackendComplete,
  onClose,
}: LearnerUploadFileSubmissionProps): JSX.Element {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  // Listen for the selection made in the previous modal
  useEffect(() => {
    const handler = (e: Event) => {
      const ce = e as CustomEvent<File | null>;
      setSelectedFile(ce.detail || null);
    };
    window.addEventListener(
      "assignment-file-selected",
      handler as EventListener
    );
    return () =>
      window.removeEventListener(
        "assignment-file-selected",
        handler as EventListener
      );
  }, []);

  const handlePickFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0] || null;
    if (file) setSelectedFile(file);
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  const handleReplace = () => fileInputRef.current?.click();
  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <div className={styles.headerContent}>
          <div className={styles.title}>Upload File Submission</div>
        </div>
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
      </div>
      <div className={styles.divider} />
      <div className={styles.content}>
        <input
          ref={fileInputRef}
          type="file"
          accept=".pdf,.doc,.docx,.ppt,.pptx,.xls,.xlsx"
          className={styles.hiddenInput}
          onChange={handlePickFile}
        />

        {selectedFile ? (
          <FileDetail
            fileName={selectedFile.name}
            fileSize={formatFileSize(selectedFile.size)}
            fileType={selectedFile.type || "File"}
            buttonIconSrc="/icons/replace.svg"
            buttonIconAlt="replace file"
            buttonLabel="Replace"
            buttonIconWidth={16}
            buttonIconHeight={16}
            onButtonClick={handleReplace}
          />
        ) : (
          <div className={styles.noFileText}>
            No file selected yet. Please choose a file in the previous step.
          </div>
        )}
      </div>
      <div className={styles.footerDivider} />
      <div className={styles.footer}>
        <div className={styles.backButton}>
          <ButtonWithoutFillColor
            onClick={onBackClick}
            className={styles.backButtonInner}
            label="Back"
          />
        </div>

        <div className={styles.uploadButton}>
          <ButtonWithoutFillColor
            dataCy="upload-file"
            onClick={async () => {
              // Transition UI first
              onSubmitClick();
              try {
                if (!selectedFile || !assignmentId) return;
                const token =
                  sessionStorage.getItem("token") ||
                  localStorage.getItem("token") ||
                  "";
                if (!token) return;
                await submitAssignment(assignmentId, token, {
                  file: selectedFile,
                });
                onUploadBackendComplete?.();
              } catch (e) {
                // File submission failed
              }
            }}
            className={styles.uploadButtonInner}
            label="Submit"
          />
        </div>
      </div>
    </div>
  );
}
