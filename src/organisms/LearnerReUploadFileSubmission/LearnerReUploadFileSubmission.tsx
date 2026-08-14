import { useEffect, useRef, useState } from "react";
import ButtonWithoutFillColor from "@/atoms/ButtonWithoutFillColor";
import FileDetail from "@/molecules/FileDetail";
import Image from "next/image";
import { formatFileSize } from "@/helpers/formatFileSize";
import { updateAssignmentSubmission } from "../../services/apiCalls/assignment";
import styles from "./LearnerReUploadFileSubmission.module.css";
import { LearnerUploadFileSubmissionProps } from "./LearnerReUploadFileSubmission.types";

export default function LearnerUploadFileSubmission({
  onSubmitClick,
  assignmentId = null,
  submissionId = null,
  submissionData = null,
  onUploadBackendComplete,
  onClose,
  submittedFile,
}: Omit<
  LearnerUploadFileSubmissionProps,
  "onBackClick" | "isSaving"
>): JSX.Element {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [isEditingUrl, setIsEditingUrl] = useState(false);
  const [editingUrl, setEditingUrl] = useState("");
  const [isUrlModified, setIsUrlModified] = useState(false);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  // Initialize editing URL when submission data changes
  useEffect(() => {
    if (submissionData?.url_text) {
      setEditingUrl(submissionData.url_text);
      setIsUrlModified(false); // Reset modification state when submission data changes
    }
  }, [submissionData?.url_text]);

  const handleSaveUrl = async () => {
    if (
      !submissionData?.id ||
      !submissionData.assignment ||
      !editingUrl ||
      (editingUrl === submissionData.url_text && !isUrlModified)
    ) {
      setIsEditingUrl(false);
      return;
    }

    const token =
      sessionStorage.getItem("token") || localStorage.getItem("token") || "";
    if (!token) {
      throw new Error("No authentication token found");
    }

    const response = await updateAssignmentSubmission(
      submissionData.assignment,
      submissionData.id,
      token,
      { url_text: editingUrl }
    );

    if (submissionData) {
      submissionData.url_text = editingUrl;
      setIsEditingUrl(false);
      setIsUrlModified(false);
      onUploadBackendComplete?.();
      onSubmitClick?.();

      if (response?.new_submission?.updated_at) {
        submissionData.updated_at = response.new_submission.updated_at;
      } else {
        submissionData.updated_at = new Date().toISOString();
      }

      if (response?.new_submission?.submission_status) {
        submissionData.submission_status =
          response.new_submission.submission_status;
      }
    }
    return response;
  };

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

  const handleUrlChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newValue = e.target.value;
    setEditingUrl(newValue);
    setIsUrlModified(newValue !== submissionData?.url_text);
  };

  // Determine if save should be disabled
  const isSaveDisabled = !selectedFile && (!isUrlModified || !editingUrl);

  const handleUpdateSubmission = async () => {
    const actualSubmissionId = submissionId || (submissionData?.id ?? null);

    if (!selectedFile || !assignmentId || !actualSubmissionId) {
      return;
    }

    const token =
      sessionStorage.getItem("token") || localStorage.getItem("token") || "";
    if (!token) {
      return;
    }

    onSubmitClick?.();

    try {
      await updateAssignmentSubmission(
        assignmentId,
        actualSubmissionId,
        token,
        { file: selectedFile }
      );
      onUploadBackendComplete?.();
    } catch (error) {
      // Error is handled by the caller
    }
  };
  return (
    <div className={styles.container} data-cy="learner-reupload-modal">
      <div className={styles.header}>
        <div className={styles.headerContent}>
          <div className={styles.title}>Edit Submission</div>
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
            dataCy="learner-reupload-file"
            fileSize={formatFileSize(selectedFile.size)}
            fileType={selectedFile.type || "File"}
            buttonIconSrc="/icons/replace.svg"
            buttonIconAlt="re-upload file"
            buttonLabel="Re-upload"
            buttonIconWidth={16}
            buttonIconHeight={16}
            onButtonClick={handleReplace}
          />
        ) : submittedFile?.file_name ? (
          <FileDetail
            fileName={submittedFile.file_name}
            dataCy="learner-reupload-file"
            fileSize={formatFileSize(submittedFile.file_size)}
            fileType={
              submittedFile.file_name.split(".").pop()?.toUpperCase() || "File"
            }
            secondaryButtonLabel="View"
            secondaryButtonClassName="border border-orange-600 text-orange-600 px-4 py-2 rounded-md transition-colors"
            onSecondaryButtonClick={() => {
              if (submittedFile?.file) {
                const raw = submittedFile.file
                  .toString()
                  .trim()
                  .replace(/`/g, "");
                const base =
                  (typeof process !== "undefined" &&
                    (process.env.NEXT_PUBLIC_BASE_URL as string)) ||
                  (typeof window !== "undefined" ? window.location.origin : "");
                const fullUrl =
                  raw.startsWith("http") || raw.startsWith("https")
                    ? raw
                    : raw.startsWith("/")
                      ? `${base}${raw}`
                      : `${base}/${raw}`;
                window.open(
                  encodeURI(fullUrl),
                  "_blank",
                  "noopener,noreferrer"
                );
              }
            }}
            buttonIconSrc="/icons/replace.svg"
            buttonIconAlt="re-upload file"
            buttonLabel="Re-upload"
            buttonIconWidth={16}
            buttonIconHeight={16}
            onButtonClick={handleReplace}
          />
        ) : submissionData?.url_text ? (
          <div className="self-stretch h-24 px-6 py-4 bg-white rounded-lg outline outline-1 outline-offset-[-1px] outline-gray-200 inline-flex justify-start items-center gap-4">
            <div data-property-1="URL" className="w-16 h-16 relative">
              <div className="w-16 h-16 left-0 top-0 absolute bg-neutral-100 rounded-lg border border-gray-200" />
              <div className="w-10 h-10 left-[11px] top-[11px] absolute overflow-hidden">
                <Image
                  src="/icons/fileurl.svg"
                  alt="url icon"
                  width={45}
                  height={45}
                />
              </div>
            </div>
            <div className="flex-1 min-w-0" data-cy="url-edit-input">
              {isEditingUrl ? (
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={editingUrl}
                    onChange={handleUrlChange}
                    onKeyDown={(e) => {
                      if (e.key === "Enter") handleSaveUrl();
                      if (e.key === "Escape") {
                        setEditingUrl(submissionData?.url_text || "");
                        setIsEditingUrl(false);
                      }
                    }}
                    onBlur={handleSaveUrl}
                    className="w-full px-3 py-2 text-sm text-gray-700 border rounded focus:outline-none"
                  />
                </div>
              ) : (
                <div
                  onClick={() => setIsEditingUrl(true)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      setIsEditingUrl(true);
                    }
                  }}
                  role="button"
                  tabIndex={0}
                  className="w-full px-3 py-2 text-sm text-gray-700 cursor-text border border-gray-200 hover:border-gray-300 rounded bg-white"
                >
                  <a
                    href={
                      submissionData?.url_text?.startsWith("http")
                        ? submissionData.url_text
                        : `https://${submissionData?.url_text}`
                    }
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block w-full truncate"
                    title="Click to edit"
                    onClick={(e) => e.preventDefault()}
                  >
                    {submissionData?.url_text}
                  </a>
                </div>
              )}
            </div>
          </div>
        ) : (
          <div className="text-gray-500 py-4">No submission found</div>
        )}
      </div>
      <div className={styles.footerDivider} />

      <div className={styles.footer}>
        <div className="flex-1" />
        <div
          className={`${styles.uploadButton} ${isSaveDisabled ? "opacity-50 pointer-events-none" : ""}`}
        >
          <ButtonWithoutFillColor
            dataCy="upload-file"
            onClick={handleUpdateSubmission}
            className={styles.uploadButtonInner}
            label="Save Changes"
            disabled={isSaveDisabled}
          />
        </div>
      </div>
    </div>
  );
}
