import LearnerFileUpload from "@/molecules/LearnerFileUpload";
import Image from "next/image";
import LearnerUrlUpload from "@/molecules/LearnersUrlUpload/LearnersUrlUpload";
import { useRef, useState } from "react";
import styles from "./LearnerUploadSubmission.module.css";
import { LearnerUploadSubmissionProps } from "./LearnerUploadSubmission.types";

export default function LearnerUploadSubmission({
  onFileUploadClick,
  onUrlSubmit,
  onClose,
  initialUrl = "",
}: LearnerUploadSubmissionProps): JSX.Element {
  const [url, setUrl] = useState<string>(initialUrl);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const handleUrlSubmit = () => {
    // handleUrlSubmit called in LearnerUploadSubmission
    if (url.trim() && onUrlSubmit) {
      // Calling onUrlSubmit with url
      onUrlSubmit(url.trim());
    } else {
      // Not calling onUrlSubmit - invalid URL or missing handler
    }
  };

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <div className={styles.headerContent}>
          <div className={styles.title}>Upload Submission</div>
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
        <div className={styles.description}>
          Please select the mode in which you would like to upload your
          assignment;
        </div>
        <div className={styles.uploadOptions}>
          <LearnerUrlUpload
            url={url}
            setUrl={setUrl}
            onSubmit={handleUrlSubmit}
          />
          <div className={styles.separator}>
            <div className={styles.separatorLine} />
            <div className={styles.separatorText}>or</div>
            <div className={styles.separatorLine} />
          </div>
          <LearnerFileUpload
            onUploadClick={() => {
              fileInputRef.current?.click();
            }}
          />
          <input
            data-cy="file-input"
            ref={fileInputRef}
            type="file"
            accept=".pdf,.doc,.docx,.ppt,.pptx,.xls,.xlsx"
            className={styles.hiddenInput}
            onChange={(e) => {
              const file = e.target.files?.[0];
              if (file) {
                onFileUploadClick();
                setTimeout(() => {
                  window.dispatchEvent(
                    new CustomEvent("assignment-file-selected", {
                      detail: file,
                    })
                  );
                }, 0);
              }
              if (fileInputRef.current) fileInputRef.current.value = "";
            }}
          />
        </div>
      </div>
    </div>
  );
}
